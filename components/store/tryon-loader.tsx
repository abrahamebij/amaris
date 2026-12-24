"use client";

import { useEffect, useRef } from "react";
import styles from "./tryon-loader.module.css";

const WIDTH = 1200;
const HEIGHT = 360;
const GAP = 2.8;

const smooth = (a: number, b: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// A subtle rectangular fade keeps the full-width dot field soft at its edges.
function edge(x: number, y: number) {
  const horizontal = 1 - smooth(0, 34, Math.min(x, WIDTH - x));
  const vertical = 1 - smooth(0, 28, Math.min(y, HEIGHT - y));
  return Math.max(0.18, 1 - Math.max(horizontal, vertical) * 0.72);
}

type Dot = { x: number; y: number; radius: number; angle: number; distance: number; opacity: number };

export function TryOnLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WIDTH * dpr;
    canvas.height = HEIGHT * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dots: Dot[] = [];
    for (let y = 2; y < HEIGHT; y += GAP) {
      for (let x = 2; x < WIDTH; x += GAP) {
        const opacity = edge(x, y);
        const dx = x - WIDTH / 2;
        const dy = (y - HEIGHT / 2) * 1.65;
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
      context.clearRect(0, 0, WIDTH, HEIGHT);

      for (const dot of dots) {
        // Two fast interleaving spiral arms span the complete rectangular field.
        const swirlA = Math.sin(2.15 * dot.angle + dot.radius * 0.026 - time * 5.8);
        const swirlB = Math.sin(-1.75 * dot.angle + dot.radius * 0.034 + time * 4.6);
        const ripple = Math.sin(dot.radius * 0.062 - time * 6.2 + Math.sin(dot.angle * 4 + time * 2));
        const focus = 0.62 + 0.38 * Math.exp(-(dot.radius * dot.radius) / (2 * 470 * 470));
        const core = 0.18 + 0.16 * (0.5 + 0.5 * Math.sin(time * 4.8 - dot.radius * 0.012));
        const wave = smooth(-0.72, 1.65, swirlA * 0.72 + swirlB * 0.62 + ripple * 0.72);
        const intensity = Math.min(1, (wave * 0.9 + core) * focus) * dot.opacity;
        if (intensity < 0.035) continue;

        context.fillStyle = `rgba(26, 26, 28, ${Math.min(1, intensity * 1.35)})`;
        context.beginPath();
        context.arc(dot.x, dot.y, 0.55 + 0.95 * intensity, 0, Math.PI * 2);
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
        <canvas ref={canvasRef} className={styles.dotsCanvas} />
      </div>
    </div>
  );
}
