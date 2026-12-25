"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import styles from "./compare-slider.module.css";

export function CompareSlider({ before, after, alt }: { before: string; after: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null);

  return (
    <div ref={frame} className={styles.frame}>
      <img src={after} alt={alt} className={styles.image} />
      <img src={before} alt="Your original photo" className={`${styles.image} ${styles.before}`} />
      <span className={styles.divider} aria-hidden="true" />
      <input
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        className={styles.range}
        aria-label="Compare your photo with the try-on"
        onChange={(event) => frame.current?.style.setProperty("--split", `${event.target.value}%`)}
      />
    </div>
  );
}
