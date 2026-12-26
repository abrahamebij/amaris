"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { CompareSlider } from "@/components/store/compare-slider";
import { Button } from "@/components/ui/button";
import { loadProfile } from "@/lib/measurement-store";
import { createPoll, deletePoll } from "@/lib/poll";
import { track } from "@/lib/track";
import type { TryOnGalleryItem } from "@/lib/tryon-gallery";

export function FittingRoom({ uid, items }: { uid: string; items: TryOnGalleryItem[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [photo, setPhoto] = useState("");
  const [comparing, setComparing] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [pollId, setPollId] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadProfile(uid)
      .then((profile) => setPhoto(profile?.referenceImageUrl ?? ""))
      .catch(() => setPhoto(""));
  }, [uid]);

  // Ignore picks that were deleted from the gallery.
  const chosen = picked.filter((url) => items.some((item) => item.imageUrl === url));

  const show = (index: number) =>
    rail.current?.children[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

  function toggle(url: string) {
    setPicked(chosen.includes(url) ? chosen.filter((item) => item !== url) : [...chosen, url].slice(-2));
  }

  async function share() {
    setBusy(true);
    setMessage("");
    try {
      const id = pollId || (await createPoll(uid, chosen));
      setPollId(id);
      const url = `${location.origin}/vote/${id}`;
      track("share");
      try {
        if (navigator.share) await navigator.share({ title: "Which one?", url });
        else await navigator.clipboard.writeText(url);
        setMessage(`Link ready: ${url}`);
      } catch {
        setMessage(`Copy your link: ${url}`);
      }
    } catch {
      setMessage("The link couldn’t be created. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function stopSharing() {
    try {
      await deletePoll(pollId);
      setPollId("");
      setMessage("Sharing stopped.");
    } catch {
      setMessage("Sharing couldn’t be stopped. Please try again.");
    }
  }

  return (
    <div className="fitting-room">
      <h2 className="text-lg font-semibold">Fitting room</h2>
      <p className="section-text">Swipe through your looks. Pick two to ask a friend.</p>

      <div ref={rail} className="fitting-rail">
        {items.map((item, index) => (
          <figure key={item.id} className="fitting-slide">
            {comparing === item.id && photo ? (
              <CompareSlider before={photo} after={item.imageUrl} alt={`Look ${index + 1}`} />
            ) : (
              <img src={item.imageUrl} alt={`Look ${index + 1}`} />
            )}
            <figcaption>
              {photo && (
                <Button variant="secondary" aria-pressed={comparing === item.id} onClick={() => setComparing(comparing === item.id ? "" : item.id)}>
                  Compare
                </Button>
              )}
              <Button
                aria-pressed={chosen.includes(item.imageUrl)}
                disabled={!!pollId}
                onClick={() => toggle(item.imageUrl)}
              >
                {chosen.includes(item.imageUrl) ? "Picked ✓" : "Pick"}
              </Button>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="fitting-thumbs">
        {items.map((item, index) => (
          <button key={item.id} type="button" aria-label={`Show look ${index + 1}`} onClick={() => show(index)}>
            <img src={item.imageUrl} alt="" />
          </button>
        ))}
      </div>

      {chosen.length === 2 && (
        <>
          <p className="section-text">Anyone with the link can see these two photos of you.</p>
          <Button disabled={busy} onClick={share}>Share “Which one?” link</Button>
          {pollId && <Button variant="secondary" onClick={stopSharing}>Stop sharing</Button>}
        </>
      )}
      {message && <p className="section-text break-all" role="status">{message}</p>}
    </div>
  );
}
