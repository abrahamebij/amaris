"use client";

import { useEffect, useRef } from "react";
import styles from "./tryon-loader.module.css";

const GAP = 6;
const LEVELS = 8;

const smooth = (a: number, b: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Dot = { x: number; y: number; angle: number; radius: number; opacity: number };

// Dots are laid out in real CSS pixels, so they stay round at any size.
function layout(width: number, height: number) {
  const dots: Dot[] = [];
  for (let y = GAP / 2; y < height; y += GAP) {
    for (let x = GAP / 2; x < width; x += GAP) {
      const dx = x - width / 2;
      const dy = y - height / 2;
      const fade = smooth(0, 30, Math.min(x, width - x, y, height - y));
      dots.push({ x, y, angle: Math.atan2(dy, dx), radius: Math.hypot(dx, dy), opacity: 0.3 + 0.7 * fade });
    }
  }
  return dots;
}

export function TryOnLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const draw = (milliseconds: number) => {
      const time = milliseconds / 1000;
      // One path per shade: 8 fills per frame instead of one per dot.
      const paths = Array.from({ length: LEVELS }, () => new Path2D());
      for (const dot of dots) {
        const swirlA = Math.sin(2 * dot.angle + dot.radius * 0.035 - time * 5);
        const swirlB = Math.sin(-2 * dot.angle + dot.radius * 0.045 + time * 4);
        const ripple = Math.sin(dot.radius * 0.07 - time * 5.5);
        const focus = 0.5 + 0.5 * Math.exp(-(dot.radius * dot.radius) / (2 * 140 * 140));
        const wave = smooth(-0.7, 1.6, swirlA * 0.72 + swirlB * 0.6 + ripple * 0.7);
        const intensity = Math.min(1, (wave * 0.95 + 0.15) * focus) * dot.opacity;
        const size = 0.7 + 1.8 * intensity;
        const path = paths[Math.min(LEVELS - 1, Math.floor(intensity * LEVELS))];
        path.moveTo(dot.x + size, dot.y);
        path.arc(dot.x, dot.y, size, 0, Math.PI * 2);
      }
      context.clearRect(0, 0, width, height);
      paths.forEach((path, level) => {
        context.fillStyle = `rgba(26, 26, 28, ${(level + 1) / LEVELS})`;
        context.fill(path);
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = layout(width, height);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div role="status" aria-live="polite" className="w-full min-w-0">
      <p className={styles.loaderLabel}>Creating your try-on</p>
      <div className={styles.loader} aria-hidden="true">
        <canvas ref={canvasRef} className={styles.dotsCanvas} />
      </div>
    </div>
  );
}
