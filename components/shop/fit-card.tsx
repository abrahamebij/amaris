"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { sizeLabels, toSizeLabel, type Garment } from "@/lib/size-estimator";
import { useSizeEstimate } from "@/lib/use-size-estimate";

type Size = { label: string; available?: string };
type Props = { garment: Garment | null; sizes: Size[]; picked: string; onPick: (label: string) => void };

// The retailer's label for the estimated size, if it is listed and in stock.
export function bestSize(sizes: Size[], estimate: string | null) {
  return sizes.find((size) => toSizeLabel(size.label) === estimate && size.available !== "OutOfStock")?.label ?? "";
}

function advice(selected: string, estimate: string) {
  const label = toSizeLabel(selected);
  if (!label) return "";
  const steps = sizeLabels.indexOf(label) - sizeLabels.findIndex((size) => size === estimate);
  if (steps === 0) return `${selected} should fit you well.`;
  return steps > 0 ? `${selected} is larger than your estimate. Expect a looser fit.` : `${selected} is smaller than your estimate. It may feel tight.`;
}

export function FitCard({ garment, sizes, picked, onPick }: Props) {
  const { user, signIn, ready, estimate } = useSizeEstimate(garment);
  if (!sizes.length && !garment) return null;

  const best = bestSize(sizes, estimate);
  const selected = picked || best;
  let headline = "";
  if (estimate) headline = best ? `Your size is ${best}.` : `Your estimated size is ${estimate}. It isn’t available here.`;

  return (
    <Card className="product-actions">
      {headline && <p className="product-name" role="status">{headline}</p>}
      {sizes.length > 0 && (
        <div className="row" aria-label="Size">
          {sizes.map(({ label, available }) => (
            <button key={label} type="button" disabled={available === "OutOfStock"} aria-pressed={selected === label} className={selected === label ? "filter-chip filter-chip-active" : "filter-chip"} onClick={() => onPick(label)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {estimate && selected && <p className="section-text">{advice(selected, estimate)}</p>}
      {garment && !user && <Button variant="secondary" onClick={() => signIn()}>Check my fit</Button>}
      {garment && ready && !estimate && <Link href="/profile" className="text-link">Check your measurements</Link>}
    </Card>
  );
}
