"use client";

import { useEffect, useState } from "react";
import { SPIRAL_PATH, SPIRAL_RECTS } from "@/components/photo/spiral";
import styles from "./GuidesOverlay.module.css";

interface Box {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Capa de guías (?guias=1): cuadrícula φ y espiral de cada pliego, sin interacción. */
export function GuidesOverlay() {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("main section[data-section], main [data-guide], footer"));
      setBoxes(
        els.map((el, i) => {
          const r = el.getBoundingClientRect();
          return { id: `${el.id || "g"}${i}`, x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
        }),
      );
      setSize({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight });
    };
    measure();
    const t = window.setTimeout(measure, 1500);
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  return (
    <div className={styles.layer} style={{ width: size.w, height: size.h }} aria-hidden="true">
      {boxes.map((b) => (
        <svg key={b.id} className={styles.box} style={{ left: b.x, top: b.y, width: b.w, height: b.h }} viewBox="0 0 1618 1000" preserveAspectRatio="none">
          {[38.2, 61.8].map((p) => (
            <g key={p}>
              <line x1={(p / 100) * 1618} y1="0" x2={(p / 100) * 1618} y2="1000" />
              <line x1="0" y1={(p / 100) * 1000} x2="1618" y2={(p / 100) * 1000} />
            </g>
          ))}
          {SPIRAL_RECTS.map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} className={styles.rect} />
          ))}
          <path d={SPIRAL_PATH} className={styles.spiral} />
        </svg>
      ))}
    </div>
  );
}
