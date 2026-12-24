"use client";

import { Card } from "@/components/ui/card";
import { fromCm } from "@/lib/measurements";
import { areasFor, ranges, sizeLabels, toSizeLabel, type Garment } from "@/lib/size-estimator";
import { useSizeEstimate } from "@/lib/use-size-estimate";

type Size = { label: string; available?: string };

export function SizeGuide({ garment, sizes }: { garment: Garment; sizes: Size[] }) {
  const { estimate, unit } = useSizeEstimate(garment);
  const status = (label: string) => {
    const match = sizes.find((size) => toSizeLabel(size.label) === label);
    if (!match) return "—";
    return match.available === "OutOfStock" ? "Sold out" : "Available";
  };

  return (
    <Card className="size-chart-card">
      <h2 className="section-title">Size guide</h2>
      <p className="section-text">Body measurements in {unit}. Sizing varies by brand.</p>
      <div className="table-scroll">
        <table className="size-chart">
          <thead>
            <tr>
              <th>Size</th>
              {areasFor[garment].map((area) => <th key={area}>{area[0].toUpperCase() + area.slice(1)}</th>)}
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {sizeLabels.map((size, index) => (
              <tr key={size} className={size === estimate ? "size-estimate" : undefined}>
                <th scope="row">{size}</th>
                {areasFor[garment].map((area) => (
                  <td key={area}>{fromCm(ranges[area][index][0], unit)}–{fromCm(ranges[area][index][1], unit)}</td>
                ))}
                <td>{status(size)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
