import { useEffect, useState } from "react";

export function useTypewriter(phrases: string[], active: boolean) {
  const [state, setState] = useState({ phrase: 0, length: 0, deleting: false });

  useEffect(() => {
    if (!active) return;
    const text = phrases[state.phrase];
    const full = !state.deleting && state.length === text.length;
    const delay = full ? 1600 : state.deleting ? 35 : 75;
    const timer = window.setTimeout(() => {
      setState((current) => {
        if (full) return { ...current, deleting: true };
        if (current.deleting && current.length === 0) return { phrase: (current.phrase + 1) % phrases.length, length: 0, deleting: false };
        return { ...current, length: current.length + (current.deleting ? -1 : 1) };
      });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [active, phrases, state]);

  return phrases[state.phrase].slice(0, state.length);
}
