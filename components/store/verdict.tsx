"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { saveVerdict, type Verdict as Answer } from "@/lib/track";

const answers: { value: Answer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "looks_off", label: "Looks off" },
];

export function Verdict({ uid, productId }: { uid: string; productId: string }) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");

  async function answer(verdict: Answer) {
    setStatus("saving");
    try {
      await saveVerdict(uid, productId, verdict);
      setStatus("saved");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "saved") return <p className="section-text" role="status">Thanks for telling us.</p>;

  return (
    <fieldset className="verdict">
      <legend>Would you wear this?</legend>
      {answers.map((item) => (
        <Button key={item.value} variant="secondary" disabled={status === "saving"} onClick={() => answer(item.value)}>
          {item.label}
        </Button>
      ))}
      {status === "failed" && <p className="form-error" role="alert">That didn’t save. Please try again.</p>}
    </fieldset>
  );
}
