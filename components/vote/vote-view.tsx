"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { castVote, loadPoll, loadVotes, type Poll } from "@/lib/poll";

export function VoteView({ id }: { id: string }) {
  const { user, signIn } = useAuth();
  const [poll, setPoll] = useState<Poll | null>();
  const [votes, setVotes] = useState<{ voterId: string; choice: number }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([loadPoll(id), loadVotes(id)])
      .then(([loaded, cast]) => {
        setPoll(loaded);
        setVotes(cast);
      })
      .catch(() => setError("This vote couldn’t be loaded."));
  }, [id]);

  const mine = votes.find((vote) => vote.voterId === user?.uid);

  async function vote(choice: number) {
    if (!user) return void signIn();
    setBusy(true);
    setError("");
    try {
      await castVote(id, user.uid, choice);
      setVotes(await loadVotes(id));
    } catch {
      setError("Your vote wasn’t saved. You may have voted already.");
    } finally {
      setBusy(false);
    }
  }

  if (error && !poll) return <p className="section form-error" role="alert">{error}</p>;
  if (poll === undefined) return <p className="section section-text">Loading…</p>;
  if (!poll) return <p className="section section-text">This vote has ended.</p>;

  return (
    <section className="section">
      <h1 className="section-title">Which one?</h1>
      <p className="section-text">{user ? "Pick your favourite look." : "Sign in to vote."} These are AI previews.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="vote-grid">
        {poll.images.map((url, index) => (
          <figure key={url}>
            <img src={url} alt={`Look ${index + 1}`} />
            <Button className="w-full" disabled={busy || !!mine} onClick={() => vote(index)}>
              {mine?.choice === index ? "Your pick" : `Vote ${index + 1}`}
            </Button>
            {(mine || user?.uid === poll.ownerId) && (
              <figcaption>{votes.filter((item) => item.choice === index).length} votes</figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
