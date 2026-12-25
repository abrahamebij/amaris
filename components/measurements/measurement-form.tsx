"use client";

import Image from "next/image";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveProfile, uploadReferenceImage, type Profile } from "@/lib/measurement-store";
import {
  fields,
  fromCm,
  parseForm,
  toCm,
  type FormValues,
  type Unit,
} from "@/lib/measurements";

function initialValues(profile: Profile | null) {
  const values: FormValues = {};
  if (!profile) return values;
  for (const { key } of fields) {
    const cm = profile.measurements[key];
    if (cm) values[key] = fromCm(cm, profile.unit);
  }
  return values;
}

export function MeasurementForm({
  uid,
  profile,
}: {
  uid: string;
  profile: Profile | null;
}) {
  const [unit, setUnit] = useState<Unit>(profile?.unit ?? "in");
  const [values, setValues] = useState(() => initialValues(profile));
  const [message, setMessage] = useState({ text: "", isError: false });
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(profile?.name ?? "");
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const queryClient = useQueryClient();
  const preview = photo?.url ?? profile?.referenceImageUrl;

  function choosePhoto(file?: File) {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(file ? { file, url: URL.createObjectURL(file) } : null);
  }

  function changeUnit(next: Unit) {
    if (next === unit) return;
    const converted: FormValues = {};
    for (const { key } of fields) {
      if (values[key])
        converted[key] = fromCm(toCm(Number(values[key]), unit), next);
    }
    setValues(converted);
    setUnit(next);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const { data, error } = parseForm(values, unit);
    if (!data)
      return setMessage({
        text: error ?? "Check your entries.",
        isError: true,
      });
    if (!name.trim()) return setMessage({ text: "Name is required.", isError: true });
    setSaving(true);
    try {
      const referenceImageUrl = photo ? await uploadReferenceImage(photo.file) : undefined;
      await saveProfile(uid, {
        name: name.trim(),
        measurements: data,
        unit,
        ...(referenceImageUrl && { referenceImageUrl }),
      });
      await queryClient.invalidateQueries({ queryKey: ["profile"] });
      setMessage({ text: "Profile saved.", isError: false });
    } catch {
      setMessage({ text: "Could not save. Please try again.", isError: true });
    }
    setSaving(false);
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        Name
        <Input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label className="field">
        Reference photo
        <Input type="file" accept="image/*" onChange={(event) => choosePhoto(event.target.files?.[0])} />
      </label>
      {preview && <Image width={320} height={400} unoptimized className="reference-preview" src={preview} alt="Your reference photo" />}
      <h2 className="product-name">Measurements</h2>
      <div className="row">
        {(["in", "cm"] as const).map((option) => (
          <Button
            key={option}
            variant={unit === option ? "primary" : "secondary"}
            aria-pressed={unit === option}
            onClick={() => changeUnit(option)}
          >
            {option === "in" ? "Inches" : "Centimetres"}
          </Button>
        ))}
      </div>
      <div className="form-grid">
        {fields.map((field) => (
          <label key={field.key} className="field">
            {field.label} ({unit}){field.required ? "" : ", optional"}
            <Input
              type="number"
              inputMode="decimal"
              step="any"
              value={values[field.key] ?? ""}
              onChange={(event) =>
                setValues({ ...values, [field.key]: event.target.value })
              }
            />
          </label>
        ))}
      </div>
      {message.text && (
        <p
          role="status"
          className={message.isError ? "form-error" : "form-note"}
        >
          {message.text}
        </p>
      )}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : "Save profile"}
      </Button>
    </form>
  );
}
