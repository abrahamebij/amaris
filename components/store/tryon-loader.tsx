"use client";

import { useEffect, useRef } from "react";
import styles from "./tryon-loader.module.css";

const SIZE = 340;
const GAP = 3.6;

const smooth = (a: number, b: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Soft circular mask keeps the moving dot field contained inside the ball.
function edge(x: number, y: number) {
  const distance = Math.hypot(x - SIZE / 2, y - SIZE / 2);
  return 1 - smooth(SIZE * 0.39, SIZE * 0.49, distance);
}

type Dot = { x: number; y: number; radius: number; angle: number; distance: number; opacity: number };

export function TryOnLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dots: Dot[] = [];
    for (let y = 5; y < SIZE; y += GAP) {
      for (let x = 5; x < SIZE; x += GAP) {
        const opacity = edge(x, y);
        if (opacity < 0.025) continue;
        const dx = x - SIZE / 2;
        const dy = y - SIZE / 2;
        dots.push({
          x,
          y,
          radius: Math.hypot(dx, dy),
          angle: Math.atan2(dy, dx),
          distance: Math.hypot(dx, dy),
          opacity,
        });
      }
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (milliseconds: number) => {
      const time = milliseconds / 1000;
      context.clearRect(0, 0, SIZE, SIZE);

      for (const dot of dots) {
        // Faster rotating spiral arms, layered with outward-moving ripples.
        const swirl = Math.sin(2.4 * dot.angle + dot.radius * 0.042 - time * 4.1);
        const ripple = Math.sin(dot.radius * 0.085 - time * 5.0 + Math.sin(dot.angle * 3 + time * 1.5));
        const focus = Math.exp(-(dot.radius * dot.radius) / (2 * 112 * 112));
        const core = Math.exp(-(dot.radius * dot.radius) / 2600) * (0.42 + 0.24 * Math.sin(time * 4.2));
        const wave = smooth(-0.55, 1.45, swirl + 0.82 * ripple);
        const intensity = Math.min(1, focus * (wave * 1.2 + core)) * dot.opacity;
        if (intensity < 0.035) continue;

        context.fillStyle = `rgba(26, 26, 28, ${Math.min(1, intensity * 1.35)})`;
        context.beginPath();
        context.arc(dot.x, dot.y, 0.65 + 1.35 * intensity, 0, Math.PI * 2);
        context.fill();
      }

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div role="status" aria-live="polite" className="w-full min-w-0">
      <p className={styles.loaderLabel}>Creating your try-on</p>
      <div className={styles.loader} aria-hidden="true">
        <div className={styles.ball}>
          <canvas ref={canvasRef} className={styles.dotsCanvas} />
        </div>
      </div>
    </div>
  );
}
