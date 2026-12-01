import type { ProjectCase as ProjectData } from "@/types";
import { Galerada } from "@/components/magazine/Galerada";
import { GoldenFrame } from "@/components/photo/GoldenFrame";
import styles from "./ProjectCase.module.css";

export function ProjectCase({ project: p, onClose }: { project: ProjectData; onClose: () => void }) {
  return (
    <article className={styles.case}>
      <header className={styles.head}>
        <div>
          <p className={styles.kicker}>{p.kicker}</p>
          <h3 id="case-title" className={styles.title}>
            {p.title}
          </h3>
        </div>
        <button type="button" className={styles.close} onClick={onClose} autoFocus>
          Cerrar
        </button>
      </header>

      <div className={styles.cols}>
        <div>
          <Block title="Contexto / problema">
            <p>{p.context}</p>
          </Block>
          <Block title="Rol">
            <p>
              {p.role}
              {p.roleNote && (
                <>
                  {" "}
                  <small>
                    <Galerada text={p.roleNote} />
                  </small>
                </>
              )}
            </p>
          </Block>
          <Block title="Enfoque / arquitectura">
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
          <Block title="Stack">
            <ul className={styles.chips}>
              {p.stack.map((s) => (
                <li key={s}>
                  <Galerada text={s} />
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Estado y aprendizajes">
            <p>{p.state}</p>
            {p.learnings && <p>Aprendizaje: {p.learnings}</p>}
            {p.progress !== undefined && (
              <>
                <div className={styles.bar} aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <span key={i} data-on={(i + 1) / 8 <= (p.progress ?? 0) + 0.0625} />
                  ))}
                </div>
                {p.progressNote && (
                  <p>
                    <small>
                      <Galerada text={p.progressNote} />
                    </small>
                  </p>
                )}
              </>
            )}
            {p.pending?.map((x) => (
              <p key={x}>
                <Galerada text={x} />
              </p>
            ))}
            {p.notes?.map((n) => (
              <p key={n} className={styles.note}>
                {n}
              </p>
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
