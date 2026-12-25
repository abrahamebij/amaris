"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveProfile, uploadReferenceImage } from "@/lib/measurement-store";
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
  const [referenceImageUrl, setReferenceImageUrl] = useState("");
  const [preview, setPreview] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const uploadAttempt = useRef(0);

  async function chooseImage(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError("Choose an image smaller than 8 MB.");
      return;
    }

    const attempt = ++uploadAttempt.current;
    setPreview(URL.createObjectURL(file));
    setReferenceImageUrl("");
    setUploadingImage(true);
    setError("");
    try {
      const uploadedUrl = await uploadReferenceImage(file);
      if (uploadAttempt.current === attempt) setReferenceImageUrl(uploadedUrl);
    } catch (cause) {
      if (uploadAttempt.current === attempt) {
        setError(cause instanceof Error ? cause.message : "Reference picture upload failed.");
      }
    } finally {
      if (uploadAttempt.current === attempt) setUploadingImage(false);
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) return setError("Enter your name.");
    if (uploadingImage) return setError("Wait for your reference picture to finish uploading.");
    if (!referenceImageUrl) return setError("Upload your reference picture.");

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
        referenceImageUrl,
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
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              void chooseImage(file);
            }}
            required={!referenceImageUrl}
            disabled={uploadingImage}
          />
        </label>

        {uploadingImage && <p className="section-text" role="status">Uploading reference picture…</p>}
        {referenceImageUrl && <p className="form-success">Reference picture uploaded.</p>}
        {preview && (
          <Image
            width={320}
            height={400}
            unoptimized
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

        <Button type="submit" disabled={saving || uploadingImage || !referenceImageUrl}>
          {saving ? "Creating your profile…" : "Complete registration"}
        </Button>
      </form>
    </section>
  );
}
