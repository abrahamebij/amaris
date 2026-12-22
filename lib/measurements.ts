export type Unit = "in" | "cm";

export const fields = [
  { key: "chest", label: "Chest", min: 60, max: 180, required: true },
  { key: "waist", label: "Waist", min: 50, max: 170, required: true },
  { key: "hips", label: "Hips", min: 60, max: 190, required: true },
  { key: "shoulder", label: "Shoulder", min: 30, max: 65, required: true },
  { key: "sleeve", label: "Sleeve", min: 40, max: 90, required: false },
  { key: "inseam", label: "Inseam", min: 50, max: 110, required: false },
] as const;

export type FieldKey = (typeof fields)[number]["key"];
export type Measurements = Partial<Record<FieldKey, number>>; // stored in cm
export type FormValues = Partial<Record<FieldKey, string>>;

const CM_PER_INCH = 2.54;
const round = (value: number) => Math.round(value * 10) / 10;

export const fromCm = (cm: number, unit: Unit) =>
  String(round(unit === "in" ? cm / CM_PER_INCH : cm));
export const toCm = (value: number, unit: Unit) =>
  round(unit === "in" ? value * CM_PER_INCH : value);

export function parseForm(values: FormValues, unit: Unit) {
  const data: Measurements = {};
  for (const field of fields) {
    const raw = values[field.key]?.trim();
    if (!raw) {
      if (field.required) return { error: `${field.label} is required.` };
      continue;
    }
    const cm = toCm(Number(raw), unit);
    if (!(cm >= field.min && cm <= field.max)) {
      return {
        error: `${field.label} should be between ${fromCm(field.min, unit)} and ${fromCm(field.max, unit)} ${unit}.`,
      };
    }
    data[field.key] = cm;
  }
  return { data };
}
