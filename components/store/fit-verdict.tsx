"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
  return issues.length
    ? `${size.size}: ${issues.join(", ")}.`
    : `${size.size} fits you well.`;
}

type FitVerdictProps = {
  product: Product;
  picked: string | null;
  onPick: (size: string) => void;
  onFit: (fitted: { uid: string; size: string }) => void;
  onSelectionFit: (suitable: boolean | null) => void;
};

export function FitVerdict({
  product,
  picked,
  onPick,
  onFit,
  onSelectionFit,
}: FitVerdictProps) {
  const { user, loading, signIn } = useAuth();
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const uid = user.uid;
    loadProfile(uid)
      .then((profile) => {
        if (!active) return;
        setLoaded({ uid, profile, failed: false });
        const closest = profile?.measurements
          ? checkFit(product, profile.measurements)?.closest
          : null;
        if (closest) onFit({ uid, size: closest.size });
      })
      .catch(() => active && setLoaded({ uid, profile: null, failed: true }));
    return () => {
      active = false;
    };
  }, [user, product, onFit]);

  const ready = !!user && loaded?.uid === user.uid;
  const measurements = ready ? loaded.profile?.measurements : undefined;
  const fit = useMemo(
    () => (measurements ? checkFit(product, measurements) : null),
    [measurements, product],
  );
  const unit = loaded?.profile?.unit ?? "cm";
  const selected = picked ?? fit?.closest.size ?? product.sizeChart[0].size;
  const result = fit?.sizes.find((size) => size.size === selected);

  useEffect(() => {
    onSelectionFit(result ? result.fits && result.stock > 0 : null);
  }, [selected, fit, onSelectionFit, result]);

  let headline = "";
  if (fit) {
    const { best, closest } = fit;
    headline = `No size fits you well. ${closest.size} is the closest.`;
    if (best)
      headline =
        best.stock > 0
          ? `Your size is ${best.size}.`
          : `${best.size} fits you, but it is sold out.`;
  }

  return (
    <Card className="product-actions">
      {headline && (
        <p className="product-name" role="status">
          {headline}
        </p>
      )}
      <div className="row">
        {product.sizeChart.map(({ size }) => (
          <button
            key={size}
            type="button"
            aria-pressed={size === selected}
            className={
              size === selected
                ? "filter-chip filter-chip-active"
                : "filter-chip"
            }
            onClick={() => onPick(size)}
          >
            {size}
          </button>
        ))}
      </div>
      {result && <p className="section-text">{describe(result, unit)}</p>}
      {!loading && !user && (
        <Button variant="secondary" onClick={() => signIn()}>
          Check my fit
        </Button>
      )}
      {ready && !fit && !loaded.failed && (
        <Link href="/profile" className="text-link">
          Add measurements
        </Link>
      )}
      {ready && loaded.failed && (
        <p className="form-error">Could not load your measurements.</p>
      )}
    </Card>
  );
}
