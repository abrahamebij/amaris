import type { Measurements } from "@/lib/measurements";

export const sizeLabels = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export type SizeLabel = (typeof sizeLabels)[number];
export type Garment = "top" | "bottom" | "dress";
type Area = "chest" | "waist" | "hips";

// General body ranges in cm. Brands and cuts differ, so results are estimates.
export const ranges: Record<Area, [number, number][]> = {
  chest: [[81, 89], [89, 97], [97, 105], [105, 113], [113, 121], [121, 132]],
  waist: [[66, 74], [74, 81], [81, 89], [89, 97], [97, 107], [107, 119]],
  hips: [[82, 90], [90, 98], [98, 106], [106, 114], [114, 122], [122, 132]],
};

export const areasFor: Record<Garment, Area[]> = { top: ["chest"], bottom: ["waist", "hips"], dress: ["chest", "waist", "hips"] };

export function garmentType(text: string): Garment | null {
  if (/\b(shoes?|sneakers?|boots?|sandals?|loafers?|heels?|bags?|backpacks?|belts?|hats?|caps?|watch(es)?|jewell?ery|sunglasses|scarf|socks?)\b/i.test(text)) return null;
  if (/\b(dress(es)?|gowns?|jumpsuits?)\b(?!\s+(shirt|pants|trousers))/i.test(text)) return "dress";
  if (/\b(trousers|pants|jeans|shorts|skirts?|leggings|joggers|chinos)\b/i.test(text)) return "bottom";
  if (/\b(shirts?|t-shirts?|tees?|tops?|hoodies?|sweaters?|sweatshirts?|jackets?|coats?|blazers?|polos?|cardigans?|blouses?|vests?|jumpers?)\b/i.test(text)) return "top";
  return null;
}

export function estimateSize(body: Measurements, garment: Garment): SizeLabel | null {
  let largest = -1;
  for (const area of areasFor[garment]) {
    const value = body[area];
    if (!value) continue;
    const index = ranges[area].findIndex(([, max]) => value <= max);
    if (index < 0) return null;
    largest = Math.max(largest, index);
  }
  return largest < 0 ? null : sizeLabels[largest];
}

const words: Record<string, SizeLabel> = { "extra small": "XS", small: "S", medium: "M", large: "L", "extra large": "XL", "x-large": "XL", "xx-large": "XXL", "2xl": "XXL" };

export function toSizeLabel(label: string): SizeLabel | null {
  const clean = label.trim().toLowerCase();
  return words[clean] ?? sizeLabels.find((size) => size.toLowerCase() === clean) ?? null;
}
