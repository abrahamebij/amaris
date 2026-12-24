"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { loadProfile } from "@/lib/measurement-store";
import { fromCm } from "@/lib/measurements";
import { areasFor, estimateSize, ranges, sizeLabels, toSizeLabel, type Garment } from "@/lib/size-estimator";

export function SizeGuide({ garment, offered }: { garment: Garment; offered: string[] }) {
  const { user } = useAuth();
  const profile = useQuery({
    queryKey: ["profile", user?.uid],
    queryFn: () => loadProfile(user!.uid),
    enabled: !!user,
  });
  const body = profile.data?.measurements;
  const unit = profile.data?.unit ?? "cm";
  const estimate = body ? estimateSize(body, garment) : null;
  const listed = offered.map(toSizeLabel).filter(Boolean);
  const missing = estimate && listed.length > 0 && !listed.includes(estimate);

  return (
    <Card className="size-chart-card">
      <h2 className="section-title">Size guide</h2>
      <p className="section-text">
        {estimate ? `Estimated size: ${estimate}. Sizing varies by brand.` : "General body measurements. Sizing varies by brand."}
      </p>
      {missing && <p className="form-error">{estimate} isn’t listed for this item.</p>}
      {!user && <p className="form-note">Sign in to see your estimated size.</p>}
      {user && profile.isSuccess && !estimate && (
        <Link href="/profile" className="text-link">Check your measurements</Link>
      )}
      <div className="table-scroll">
        <table className="size-chart">
          <thead>
            <tr>
              <th>Size</th>
              {areasFor[garment].map((area) => <th key={area}>{area[0].toUpperCase() + area.slice(1)} ({unit})</th>)}
            </tr>
          </thead>
          <tbody>
            {sizeLabels.map((size, index) => (
              <tr key={size} className={size === estimate ? "size-estimate" : undefined}>
                <th scope="row">{size}</th>
                {areasFor[garment].map((area) => (
                  <td key={area}>{fromCm(ranges[area][index][0], unit)}–{fromCm(ranges[area][index][1], unit)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
