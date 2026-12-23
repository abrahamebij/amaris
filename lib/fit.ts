import { fields, type FieldKey, type Measurements } from "@/lib/measurements";
import type { Category, Product, SizeChartRow } from "@/lib/products";

export type AreaResult = {
  key: FieldKey;
  label: string;
  status: "tight" | "good" | "loose";
  by: number;
};
export type SizeResult = {
  size: string;
  stock: number;
  areas: AreaResult[];
  fits: boolean;
  tight: boolean;
  score: number;
};

type Range = [min: number, max: number];

// Ease = garment measurement minus body measurement, in cm.
const chestEase: Record<Category, Range> = {
  Shirts: [4, 14],
  Knitwear: [2, 14],
  Sweatshirts: [6, 18],
};
const otherEase: Partial<Record<FieldKey, Range>> = {
  waist: [2, 30],
  hips: [0, 24],
  shoulder: [-1, 6],
  sleeve: [-3, 6],
};

function sizeResult(
  row: SizeChartRow,
  body: Measurements,
  category: Category,
): SizeResult {
  const areas: AreaResult[] = [];
  let score = 0;

  for (const { key, label } of fields) {
    const garment = row.measurements[key];
    const own = body[key];
    const range = key === "chest" ? chestEase[category] : otherEase[key];
    if (!garment || !own || !range) continue;
    if (key === "sleeve" && garment < 40) continue; // short sleeves

    const ease = garment - own;
    const [min, max] = range;
    const status = ease < min ? "tight" : ease > max ? "loose" : "good";
    const by =
      status === "tight" ? min - ease : status === "loose" ? ease - max : 0;
    areas.push({ key, label, status, by: Math.round(by * 10) / 10 });
    if (key === "chest") score += Math.abs(ease - (min + max) / 2);
    if (key === "shoulder") score += Math.abs(ease - 2);
  }

  const tight = areas.some((area) => area.status === "tight");
  const bigOnTop = areas.some(
    (area) =>
      area.status === "loose" &&
      (area.key === "chest" || area.key === "shoulder"),
  );
  return {
    size: row.size,
    stock: row.stock,
    areas,
    tight,
    fits: !tight && !bigOnTop,
    score,
  };
}

export function checkFit(product: Product, body: Measurements) {
  if (!body.chest) return null;
  const sizes = product.sizeChart.map((row) =>
    sizeResult(row, body, product.category),
  );
  const byScore = (list: SizeResult[]) =>
    [...list].sort((a, b) => a.score - b.score)[0];
  const fitting = sizes.filter((size) => size.fits);
  const best =
    byScore(fitting.filter((size) => size.stock > 0)) ??
    byScore(fitting) ??
    null;
  const roomy = sizes.filter((size) => !size.tight);
  const closest = best ?? byScore(roomy.length ? roomy : sizes);
  return { sizes, best, closest };
}
