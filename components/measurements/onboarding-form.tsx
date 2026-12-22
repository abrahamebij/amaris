"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveProfile } from "@/lib/measurement-store";
import {
  fields,
  parseForm,
  type FormValues,
  type Unit,
} from "@/lib/measurements";

export function OnboardingForm({
  uid,
  initialName,
}: {
  uid: string;
  initialName: string;
}) {
  const [name, setName] = useState(initialName);
  const [unit, setUnit] = useState<Unit>("in");
  const [values, setValues] = useState<FormValues>({});
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function chooseImage(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return setError("Choose an image file.");
    }

    if (file.size > 8 * 1024 * 1024) {
      return setError("Choose an image smaller than 8 MB.");
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) return setError("Enter your name.");
    if (!image) return setError("Upload your reference picture.");

    const parsed = parseForm(values, unit);

    if (!parsed.data) {
      return setError(parsed.error ?? "Check your measurements.");
    }

    setSaving(true);
    setError("");

    try {
      await saveProfile(uid, {
        name: name.trim(),
        measurements: parsed.data,
        unit,
        referenceImage: image,
      });

      window.location.reload();
    } catch (cause) {
      console.error("Profile registration failed", cause);
      setError("We couldn’t save your registration. Please try again.");
      setSaving(false);
    }
  }

  return (
    <section className="onboarding-panel">
      <p className="badge">WELCOME TO AMARIS</p>

      <h1 id="onboarding-title" className="section-title">
        Let’s set up your fit profile.
      </h1>

      <p className="section-text">
        Add your details once. We’ll use your reference picture whenever you try
        on a garment.
      </p>

      <form className="form" onSubmit={submit}>
        <label className="field">
          Your name
          <Input
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label className="field">
          Reference picture
          <span className="section-text">
            Choose a clear, full-body photo. This will be your default try-on
            image.
          </span>
          <Input
            type="file"
            accept="image/*"
            onChange={(event) => chooseImage(event.target.files?.[0])}
            required={!image}
          />
        </label>

        {preview && (
          <img
            className="reference-preview"
            src={preview}
            alt="Your selected reference"
          />
        )}

        <div className="measurement-heading">
          <div>
            <h2 className="font-semibold">Your measurements</h2>
            <p className="section-text">Use the numbers from your tailor.</p>
          </div>

          <div className="row">
            {(["in", "cm"] as const).map((option) => (
              <Button
                key={option}
                variant={unit === option ? "primary" : "secondary"}
                aria-pressed={unit === option}
                onClick={() => setUnit(option)}
              >
                {option === "in" ? "Inches" : "Centimetres"}
              </Button>
            ))}
          </div>
        </div>

        <div className="form-grid">
          {fields.map((field) => (
            <label key={field.key} className="field">
              {field.label} ({unit}){field.required ? "" : " — optional"}
              <Input
                type="number"
                inputMode="decimal"
                step="any"
                value={values[field.key] ?? ""}
                onChange={(event) =>
                  setValues({
                    ...values,
                    [field.key]: event.target.value,
                  })
                }
              />
            </label>
          ))}
        </div>

        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}

        <Button type="submit" disabled={saving}>
          {saving ? "Creating your profile…" : "Complete registration"}
        </Button>
      </form>
    </section>
  );
}
