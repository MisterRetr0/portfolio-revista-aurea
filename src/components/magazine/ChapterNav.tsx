"use client";

import { useEffect, useState } from "react";
import { chapters, type ChapterId } from "./chapters";
import styles from "./ChapterNav.module.css";

/** Barra inferior (móvil) / índice lateral con folios Fibonacci (≥ 987px). */
export function ChapterNav() {
  const [active, setActive] = useState<ChapterId>("portada");

  useEffect(() => {
    const els = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id as ChapterId);
        }
      },
      { rootMargin: "-38.2% 0px -61.8% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className={styles.nav} aria-label="Capítulos de la revista">
      <ol className={styles.list}>
        {chapters.map((c) => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              className={styles.link}
              aria-current={active === c.id ? "location" : undefined}
            >
              <span className={styles.folio}>{c.folio}</span>
              <span className={styles.label}>{c.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
