"use client";

import { useRef, useState } from "react";
import type { ProjectCase as ProjectData } from "@/types";
import { track } from "@/lib/telemetry-client";
import { Galerada } from "@/components/magazine/Galerada";
import { ProjectCase } from "./ProjectCase";
import styles from "./Projects.module.css";

export function ProjectsBoard({ projects }: { projects: ProjectData[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = projects.find((p) => p.id === openId) ?? null;

  function open(p: ProjectData) {
    setOpenId(p.id);
    track({ type: "project_open", path: window.location.pathname, project: p.id });
    // el <dialog> se abre tras renderizar su contenido
    requestAnimationFrame(() => dialogRef.current?.showModal());
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <ul className={styles.grid}>
        {projects.map((p, i) => (
          <li key={p.id} className={`${styles.cell} ${i === 0 ? styles.wide : ""}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
            <article className={styles.card} data-status={p.status}>
              <p className={styles.kicker}>{p.kicker}</p>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.summary}>{p.summary}</p>
              <p className={styles.status}>
                <span className={styles.dot} aria-hidden="true" />
                {p.statusLabel}
                {p.stage ? ` · ${p.stage}` : ""}
              </p>
              {p.progress !== undefined && (
                <div className={styles.bar} role="img" aria-label={`Avance de ejemplo: ${Math.round(p.progress * 100)} %`}>
                  <span style={{ transform: `scaleX(${p.progress})` }} />
                </div>
              )}
              <ul className={styles.chips}>
                {p.stack.slice(0, 4).map((s) => (
                  <li key={s}>
                    <Galerada text={s} />
                  </li>
                ))}
              </ul>
              <button type="button" className={styles.open} onClick={() => open(p)} aria-haspopup="dialog">
                Abrir caso de estudio<span className="sr-only">: {p.title}</span>
              </button>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="case-title"
        onClose={() => setOpenId(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {current && <ProjectCase project={current} onClose={close} />}
      </dialog>
    </>
  );
}
