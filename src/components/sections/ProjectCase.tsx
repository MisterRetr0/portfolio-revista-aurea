import type { ProjectCase as ProjectData } from "@/types";
import { Galerada } from "@/components/magazine/Galerada";
import { GoldenFrame } from "@/components/photo/GoldenFrame";
import styles from "./ProjectCase.module.css";

export function ProjectCase({ project: p, onClose }: { project: ProjectData; onClose: () => void }) {
  return (
    <article className={styles.case}>
      <header className={styles.head}>
        <div>
          <h3 id="case-title" className={styles.title}>
            {p.title}
          </h3>
          <p className={styles.sub}>{p.kicker}</p>
        </div>
        <button type="button" className={`${styles.close} hand`} onClick={onClose} autoFocus>
          Cerrar
        </button>
      </header>

      <div className={styles.cols}>
        <div>
          <Block title="Contexto y problema">
            <p>{p.context}</p>
          </Block>
          <Block title="Rol">
            <p>
              {p.role}
              {p.roleNote && (
                <>
                  {" "}
                  <Galerada text={p.roleNote} />
                </>
              )}
            </p>
          </Block>
          <Block title="Enfoque y arquitectura">
            <ul className={styles.list}>
              {p.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Block>
          {p.stages && (
            <Block title="Etapas">
              <ol className={styles.stages}>
                {p.stages.map((s) => (
                  <li key={s} data-current={s === p.stage || (p.stage?.startsWith(s) ?? false)}>
                    {s}
                  </li>
                ))}
              </ol>
            </Block>
          )}
          <Block title="Herramientas">
            <p>
              {p.stack.map((s, k, arr) => (
                <span key={s}>
                  <Galerada text={s} />
                  {k < arr.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </Block>
          <Block title="Estado y aprendizajes">
            <p>{p.state}</p>
            {p.learnings && <p>Aprendizaje: {p.learnings}</p>}
            {p.progress !== undefined && (
              <p>
                Avance aproximado: {Math.round(p.progress * 100)} %.
                {p.progressNote && (
                  <>
                    {" "}
                    <Galerada text={p.progressNote} />
                  </>
                )}
              </p>
            )}
            {p.pending?.map((x) => (
              <p key={x}>
                <Galerada text={x} />
              </p>
            ))}
            {p.notes?.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </Block>
        </div>
        <GoldenFrame framing={p.framing} orientation="vertical" />
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={styles.block}>
      <h4 className={styles.h}>{title}</h4>
      {children}
    </section>
  );
}
