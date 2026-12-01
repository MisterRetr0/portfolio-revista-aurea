"use client";

import { useEffect, useRef } from "react";
import styles from "./GloveCursor.module.css";

/** Cursor de guante blanco (de Grano) para punteros finos. Sigue al ratón con transform y lerp. */
export function GloveCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    if (!el || !root.hasAttribute("data-glove")) return;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let scale = 1;
    let target = 1;
    let raf = 0;
    let running = false;

    const tick = () => {
      x += (tx - x) * 0.25;
      y += (ty - y) * 0.25;
      scale += (target - scale) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 || Math.abs(target - scale) > 0.01) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as Element | null;
      target = t?.closest("a, button, summary, label, [role='radio']") ? 1.5 : 1;
      el.dataset.on = "true";
      kick();
    };
    const onLeave = () => {
      el.dataset.on = "false";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={styles.glove} data-on="false" aria-hidden="true">
      <svg viewBox="0 0 40 44" focusable="false">
        <g className={styles.g}>
          <circle cx="16" cy="24" r="11" />
          <circle cx="7" cy="14" r="4.5" />
          <circle cx="15" cy="9" r="4.5" />
          <circle cx="23" cy="10" r="4.5" />
          <circle cx="29" cy="17" r="4.5" />
        </g>
      </svg>
    </div>
  );
}
