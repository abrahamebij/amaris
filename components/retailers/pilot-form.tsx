"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestPilot } from "@/lib/track";

export function PilotForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    setStatus("sending");
    try {
      await requestPilot({ store: read("store"), email: read("email"), website: read("website") });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") return <p className="form-success" role="status">Request received. We’ll email you.</p>;

  return (
    <form className="form" onSubmit={submit}>
      <label className="field">Store name<Input name="store" required maxLength={100} autoComplete="organization" /></label>
      <label className="field">Work email<Input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label className="field">Store website, optional<Input name="website" maxLength={200} autoComplete="url" /></label>
      {status === "failed" && <p className="form-error" role="alert">We couldn’t send that. Please try again.</p>}
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a pilot"}
      </Button>
    </form>
  );
}
