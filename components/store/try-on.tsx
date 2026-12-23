"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { loadProfile } from "@/lib/measurement-store";
import { runTryOn, savedResult } from "@/lib/tryon-client";
import type { Product } from "@/lib/products";

export function TryOn({ product }: { product: Product }) {
  const { user, loading, signIn } = useAuth();
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ uid: string; url: string } | null>(
    null,
  );

  async function handleClick() {
    if (!user) return void signIn();
    setError("");
    setBusy(true);
    try {
      const photoUrl = (await loadProfile(user.uid))?.referenceImageUrl;
      if (!photoUrl)
        throw new Error("Add a reference picture on your profile first.");
      const key = `tryon:${user.uid}:${product.id}:${photoUrl}`;
      const url =
        savedResult(key) ?? (await runTryOn(user, product.id, photoUrl, key));
      setResult({ uid: user.uid, url });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Try-on failed.");
    }
    setBusy(false);
  }

  return (
    <>
      {user && (
        <label className="row form-note">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          I’m 18 or older, this photo is of me, and Clothsy AI may process it.
        </label>
      )}
      <Button
        disabled={loading || busy || (!!user && !consent)}
        onClick={handleClick}
      >
        {busy ? "Creating your try-on…" : user ? "Try on" : "Sign in to try on"}
      </Button>
      {busy && (
        <p className="form-note" role="status">
          This usually takes under 30 seconds.
        </p>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}{" "}
          <Link href="/profile" className="text-link">
            Profile
          </Link>
        </p>
      )}
      {result && result.uid === user?.uid && (
        <figure>
          <Image
            src={result.url}
            alt={`You wearing the ${product.name}`}
            width={900}
            height={1350}
            unoptimized
            className="product-detail-image"
          />
          <figcaption className="form-note">
            AI-generated preview. It shows the look, not the exact fit.
          </figcaption>
        </figure>
      )}
    </>
  );
}
