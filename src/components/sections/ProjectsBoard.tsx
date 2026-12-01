"use client";

import { useRef, useState } from "react";
import type { ProjectCase as ProjectData } from "@/types";
import { track } from "@/lib/telemetry-client";
import { Galerada } from "@/components/magazine/Galerada";
import { GoldenFrame } from "@/components/photo/GoldenFrame";
import { FRAMINGS, subjectOf } from "@/components/photo/framings";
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
      <ol className={styles.list}>
        {projects.map((p, i) => {
          const s = subjectOf(FRAMINGS[p.framing]);
          const inverted = i % 2 === 1;
          return (
            <li
              key={p.id}
              className={`${styles.pliego} ${inverted ? styles.inverted : ""}`}
              data-guide
              style={{ "--sx": s.x / 100, "--sy": s.y / 100 } as React.CSSProperties}
            >
              <p className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className={styles.info}>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.sub}>{p.kicker}</p>
                <p className={styles.summary}>{p.summary}</p>
                <p className={styles.stack}>
                  {p.stack.slice(0, 6).map((item, k, arr) => (
                    <span key={item}>
                      <Galerada text={item} />
                      {k < arr.length - 1 ? ", " : "."}
                    </span>
                  ))}
                </p>
                <p className={styles.status}>
                  {p.statusLabel}
                  {p.stage ? `, etapa ${p.stage.toLowerCase()}` : ""}.
                </p>
                <button type="button" className={`${styles.open} hand`} onClick={() => open(p)} aria-haspopup="dialog">
                  Leer el caso<span className="sr-only">: {p.title}</span>
                </button>
              </div>
              <div className={styles.frame}>
                <GoldenFrame framing={p.framing} parallax />
              </div>
            </li>
          );
        })}
      </ol>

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
