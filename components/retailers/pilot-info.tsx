"use client";

import { useRef } from "react";
import { FiInfo, FiX } from "react-icons/fi";
import styles from "@/components/measurements/measurement-field.module.css";

const points = [
  { title: "Show it on the shopper", text: "Let people see a piece on their own photo before they decide." },
  { title: "Learn what puts them off", text: "Collect a yes, no or “looks off” answer on each preview." },
  { title: "Measure the difference", text: "A pilot compares purchases with and without try-on." },
];

export function PilotInfo() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={styles.info}
        aria-label="What a pilot includes"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <FiInfo aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="pilot-info-title"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className={styles.panel}>
          <div className={styles.top}>
            <h2 id="pilot-info-title">What a pilot includes</h2>
            <button type="button" className={styles.info} aria-label="Close" onClick={() => dialog.current?.close()}>
              <FiX aria-hidden="true" />
            </button>
          </div>
          {points.map((point) => (
            <div key={point.title}>
              <h3 className="step-title">{point.title}</h3>
              <p className="section-text">{point.text}</p>
            </div>
          ))}
        </div>
      </dialog>
    </>
  );
}
