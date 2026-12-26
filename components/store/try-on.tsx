"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiDownload, FiLoader } from "react-icons/fi";
import { useAuth } from "@/components/auth/auth-provider";
import { AiInfo } from "@/components/store/ai-info";
import { CompareSlider } from "@/components/store/compare-slider";
import { TryOnLoader } from "@/components/store/tryon-loader";
import { Button } from "@/components/ui/button";
import { loadProfile } from "@/lib/measurement-store";
import { runTryOn, savedResult } from "@/lib/tryon-client";
import { downloadTryOnImage, saveTryOnImage } from "@/lib/tryon-gallery";
import { track } from "@/lib/track";
import { Verdict } from "@/components/store/verdict";
import type { Product } from "@/lib/products";

export function TryOn({ product }: { product: Pick<Product, "id" | "name"> }) {
  const { user, loading, signIn } = useAuth();
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ uid: string; url: string; photo: string } | null>(null);
  const [comparing, setComparing] = useState(false);

  async function handleClick() {
    if (!user) return void signIn();
    setError("");
    setBusy(true);
    try {
      const photoUrl = (await loadProfile(user.uid))?.referenceImageUrl;
      if (!photoUrl)
        throw new Error("Add a reference picture on your profile first.");
      const key = `tryon:${user.uid}:${product.id}:${photoUrl}`;
      const cached = savedResult(key);
      const url = cached ?? (await runTryOn(user, product.id, photoUrl, key));
      setResult({ uid: user.uid, url, photo: photoUrl });
      if (!cached) track("tryon", product.id);
      try {
        await saveTryOnImage(user.uid, product.id, url);
      } catch (saveError) {
        console.error("Try-on gallery save failed", saveError);
        setError("Your try-on is ready, but it couldn’t be saved to your gallery. Please try again later.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Try-on failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDownload() {
    if (!result || downloading) return;
    setDownloading(true);
    setError("");
    try {
      await downloadTryOnImage(result.url, `amaris-try-on-${product.id}.jpg`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Download failed.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="w-full min-w-0 flex flex-col gap-2 mt-4">
      {!busy && !result && user && (
        <label className="consent">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          I’m 18 or older, this photo is of me, and Clothsy AI may process it.
        </label>
      )}
      {!busy && !result && (
        <Button
          disabled={loading || (!!user && !consent)}
          onClick={handleClick}
          className="w-full"
        >
          {user ? "Try on" : "Sign in to try on"}
        </Button>
      )}
      {busy && <TryOnLoader />}
      {error && (
        <p className="form-error" role="alert">
          {error} {error.includes("reference picture") && (
            <Link href="/profile" className="text-link">Profile</Link>
          )}
        </p>
      )}
      {result && result.uid === user?.uid && (
        <div className="overlay-anchor">
          {comparing ? (
            <CompareSlider before={result.photo} after={result.url} alt={`You wearing the ${product.name}`} />
          ) : (
            <Image
              src={result.url}
              alt={`You wearing the ${product.name}`}
              width={900}
              height={1350}
              unoptimized
              className="tryon-image tryon-reveal"
              onLoad={(event) => event.currentTarget.classList.add("is-loaded")}
            />
          )}
          <button
            type="button"
            className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-surface text-ink shadow-sm"
            aria-label={downloading ? "Downloading" : "Download try-on image"}
            aria-busy={downloading}
            disabled={downloading}
            onClick={handleDownload}
          >
            {downloading ? (
              <FiLoader className="animate-spin" aria-hidden="true" />
            ) : (
              <FiDownload aria-hidden="true" />
            )}
          </button>
          <AiInfo />
          <Button variant="secondary" className="mt-2 w-full" aria-pressed={comparing} onClick={() => setComparing((on) => !on)}>
            {comparing ? "Show result only" : "Compare with my photo"}
          </Button>
          <Verdict key={result.url} uid={result.uid} productId={product.id} />
        </div>
      )}
    </div>
  );
}
