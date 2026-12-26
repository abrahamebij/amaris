"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import styles from "./cookie-notice.module.css";

const KEY = "amaris:cookie-notice";
const EVENT = "amaris:cookie-notice-change";
let dismissed = false;

function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

function isOpen() {
  try {
    return !dismissed && !localStorage.getItem(KEY);
  } catch {
    return !dismissed;
  }
}

function dismiss() {
  dismissed = true;
  try {
    localStorage.setItem(KEY, "seen");
  } catch {
    // Storage is blocked: hide for this visit only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function CookieNotice() {
  // Server renders nothing, so returning visitors never see a flash.
  const open = useSyncExternalStore(subscribe, isOpen, () => false);
  if (!open) return null;

  return (
    <aside className={styles.notice} aria-label="Cookie notice">
      <span className={styles.cookie} aria-hidden="true" />
      <div>
        <p className={styles.title}>One tiny cookie talk</p>
        <p className={styles.text}>
          We only use cookies and browser storage to keep you signed in and remember your
          try-ons. We count try-ons, shares and store clicks without your name. No ad trackers. <Link href="/privacy">Privacy policy</Link>
        </p>
        <button type="button" className="button button-primary" onClick={dismiss}>
          Got it
        </button>
      </div>
    </aside>
  );
}
