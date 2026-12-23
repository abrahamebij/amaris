"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { checkFit, type SizeResult } from "@/lib/fit";
import { loadProfile, type Profile } from "@/lib/measurement-store";
import { fromCm, type Unit } from "@/lib/measurements";
import type { Product } from "@/lib/products";

type Loaded = { uid: string; profile: Profile | null; failed: boolean };

function describe(size: SizeResult, unit: Unit) {
  const issues = size.areas
    .filter((area) => area.status !== "good")
    .map((area) => {
      const amount = `${fromCm(area.by, unit)} ${unit}`;
      if (area.key === "sleeve")
        return `sleeves ${area.status === "tight" ? "short" : "long"} by ${amount}`;
      return `${area.status} at the ${area.label.toLowerCase()} by ${amount}`;
    });
  if (!issues.length) return `${size.size} fits you well.`;
  const text = issues.join(", ");
  return `${size.size}: ${text}.`;
}

export function FitVerdict({ product }: { product: Product }) {
  const { user, loading, signIn } = useAuth();
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const uid = user.uid;
    loadProfile(uid)
      .then((profile) => active && setLoaded({ uid, profile, failed: false }))
      .catch(() => active && setLoaded({ uid, profile: null, failed: true }));
    return () => {
      active = false;
    };
  }, [user]);

  if (loading || (user && loaded?.uid !== user.uid)) {
    return <p className="form-note">Checking your fit…</p>;
  }
  if (!user) {
    return (
      <Card className="product-actions">
        <p className="section-text">Sign in to see which size fits you.</p>
        <Button onClick={() => signIn()}>Check my fit</Button>
      </Card>
    );
  }
  if (loaded?.failed)
    return (
      <p className="form-error">
        Could not load your measurements. Refresh to try again.
      </p>
    );

  const fit = loaded?.profile?.measurements
    ? checkFit(product, loaded.profile.measurements)
    : null;
  if (!fit) {
    return (
      <Card className="product-actions">
        <p className="section-text">
          Add your measurements to check this size guide.
        </p>
        <Link href="/profile" className="button button-primary">
          Add measurements
        </Link>
      </Card>
    );
  }

  const unit = loaded?.profile?.unit ?? "cm";
  const { sizes, best, closest } = fit;
  const selected = sizes.find((size) => size.size === picked) ?? closest;
  let headline = `No size fits you well. ${closest.size} is the closest.`;
  if (best)
    headline =
      best.stock > 0
        ? `Your size is ${best.size}.`
        : `${best.size} fits you, but it is sold out.`;

  return (
    <Card className="product-actions">
      <p className="product-name" role="status">
        {headline}
      </p>
      <div className="row">
        {sizes.map((size) => (
          <button
            key={size.size}
            type="button"
            aria-pressed={size.size === selected.size}
            className={
              size.size === selected.size
                ? "filter-chip filter-chip-active"
                : "filter-chip"
            }
            onClick={() => setPicked(size.size)}
          >
            {size.size}
          </button>
        ))}
      </div>
      <p className="section-text">{describe(selected, unit)}</p>
      <p className={selected.stock > 0 ? "form-note" : "form-error"}>
        {selected.stock > 0 ? `${selected.stock} in stock` : "Sold out"}
      </p>
      {!selected.fits && (
        <p className="form-error">This size is not recommended for you.</p>
      )}
    </Card>
  );
}
