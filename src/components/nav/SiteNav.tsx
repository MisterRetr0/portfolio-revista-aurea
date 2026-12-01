"use client";

import { useEffect, useRef, useState } from "react";
import { MoodSelector } from "@/components/mood/MoodDial";
import styles from "./SiteNav.module.css";

const LINKS = [
  { id: "camino", label: "Camino" },
  { id: "proyectos", label: "Proyectos" },
  { id: "capacidades", label: "Herramientas" },
  { id: "contacto", label: "Contacto" },
] as const;

/** Barra superior fija: monograma, enlaces de sección, mood y acción. En móvil, menú a pantalla completa. */
export function SiteNav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinelRef = useRef<HTMLSpanElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const els = ["portada", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-38.2% 0px -61.8% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const s = sentinelRef.current;
    if (!s) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry) setScrolled(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(s);
    return () => io.disconnect();
  }, []);

  function openMenu() {
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <>
      <span ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
      <header className={styles.bar} data-scrolled={scrolled}>
        <div className={styles.bg} aria-hidden="true" />
        <div className={styles.inner}>
          <a href="#portada" className={styles.mono} aria-label="Camilo Jiménez Loaiza, ir a la portada">
            CJ
          </a>
          <nav className={styles.links} aria-label="Secciones">
            <ul>
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={styles.link} aria-current={active === l.id ? "location" : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.right}>
            <MoodSelector />
            <a href="#contacto" className={styles.cta}>
              Escríbeme
            </a>
          </div>
          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-haspopup="dialog"
            onClick={openMenu}
          >
            Menú
          </button>
        </div>
      </header>
      <dialog
        id="menu-movil"
        ref={dialogRef}
        className={styles.overlay}
        aria-label="Menú"
        onClose={() => {
          setOpen(false);
          menuBtnRef.current?.focus();
        }}
      >
        <div className={styles.overlayTop}>
          <span className={styles.mono} aria-hidden="true">
            CJ
          </span>
          <button type="button" className={styles.menuBtn} onClick={closeMenu} style={{ display: "inline-flex" }} autoFocus>
            Cerrar
          </button>
        </div>
        <ul className={styles.overlayLinks}>
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={closeMenu}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <MoodSelector />
        <a href="#contacto" className={styles.overlayCta} onClick={closeMenu}>
          Escríbeme
        </a>
      </dialog>
    </>
  );
}
