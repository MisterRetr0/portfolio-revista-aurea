"use client";

import { useEffect, useState } from "react";
import styles from "./CornerMeta.module.css";

const ORDER = ["portada", "camino", "proyectos", "capacidades", "contacto"] as const;
const TOTAL = 6; // cinco pliegos y el colofón

/** Metadatos de esquina: indicación de scroll (abajo a la izquierda) y contador de sección (abajo a la derecha). */
export function CornerMeta() {
  const [index, setIndex] = useState(1);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const els = [...ORDER.map((id) => document.getElementById(id)), document.getElementById("colofon")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = els.findIndex((el) => el === e.target);
          if (i >= 0) setIndex(i + 1);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => el && io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <p className={styles.scroll} data-hidden={scrolled} aria-hidden="true">
        (Scroll)
      </p>
      <p className={styles.count} aria-hidden="true">
        {String(index).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
      </p>
    </>
  );
}
