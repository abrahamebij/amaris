"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { FiInfo, FiX } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import type { FieldKey } from "@/lib/measurements";
import styles from "./measurement-field.module.css";

const guides: Record<FieldKey, { image: string; tip: string }> = {
  chest: { image: "chest", tip: "Wrap the tape around the fullest part of your chest, keeping it level." },
  waist: { image: "waist", tip: "Measure around your natural waist, the narrowest part of your torso." },
  hips: { image: "hip", tip: "Stand with feet together and measure around the fullest part of your hips." },
  shoulder: { image: "shoulders", tip: "Measure across your upper back, from one shoulder tip to the other." },
  sleeve: { image: "sleeve", tip: "Relax your arm and measure from shoulder tip, past the elbow, to your wrist." },
  inseam: { image: "inseam", tip: "Measure down the inside of your leg, from crotch to ankle." },
};

type Props = {
  field: { key: FieldKey; label: string };
  caption: string;
  value: string;
  onChange: (value: string) => void;
};

export function MeasurementField({ field, caption, value, onChange }: Props) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const guide = guides[field.key];

  return (
    <div className="field">
      <span className={styles.heading}>
        <label htmlFor={id}>{caption}</label>
        <button
          type="button"
          className={styles.info}
          aria-label={`How to measure ${field.label.toLowerCase()}`}
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <FiInfo aria-hidden="true" />
        </button>
      </span>
      <Input
        id={id}
        type="number"
        inputMode="decimal"
        step="any"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={`${id}-title`}
        // A tap on the backdrop targets the dialog itself.
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className={styles.panel}>
          <div className={styles.top}>
            <h3 id={`${id}-title`}>{field.label}</h3>
            <button type="button" className={styles.info} aria-label="Close" onClick={() => dialog.current?.close()}>
              <FiX aria-hidden="true" />
            </button>
          </div>
          <Image
            src={`/measurements/${guide.image}.jpg`}
            alt={`Where to measure your ${field.label.toLowerCase()}`}
            width={1024}
            height={1024}
            sizes="(max-width: 420px) 90vw, 384px"
            className={styles.image}
          />
          <p>{guide.tip}</p>
        </div>
      </dialog>
    </div>
  );
}
