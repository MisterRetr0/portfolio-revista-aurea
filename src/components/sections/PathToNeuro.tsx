import { academicPractice, pathNodes } from "@/content/path";
import { profile } from "@/content/profile";
import { Spread } from "@/components/magazine/Spread";
import { PullQuote } from "@/components/magazine/PullQuote";
import styles from "./PathToNeuro.module.css";

function Leaf() {
  return (
    <svg className={styles.leaf} viewBox="0 0 80 40" aria-hidden="true" focusable="false">
      <path d="M4 20 C24 0 56 0 76 20 C56 40 24 40 4 20 Z M4 20 L76 20" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Mountains() {
  return (
    <svg className={styles.mountains} viewBox="0 0 233 89" aria-hidden="true" focusable="false">
      <path d="M0 80 L34 34 L55 58 L89 13 L132 66 L160 40 L233 82" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function PathToNeuro() {
  return (
    <Spread
      id="camino"
      folio="02"
      kicker="Camino a la neurociencia"
      title="De los sistemas a las redes neuronales"
      below
      aside={
        <div className={styles.aside} data-reveal>
          <PullQuote cite="Nota del editor">
            Esto es lo que estudio y hacia dónde voy: no una credencial, un rumbo.
          </PullQuote>
          <Leaf />
          <Mountains />
          <p className={styles.practice}>{academicPractice}</p>
          <p className={styles.practice}>Enfoque: {profile.focus.join("; ")}.</p>
        </div>
      }
    >
      <ol className={styles.timeline}>
        {pathNodes.map((n, i) => (
          <li
            key={n.id}
            className={`${styles.node} ${n.horizon ? styles.horizon : ""}`}
            style={{ "--i": i, "--indent": `${Math.min(n.folio, 13) * 0.382}rem` } as React.CSSProperties}
            data-reveal
          >
            <span className={styles.folio} aria-hidden="true">
              {String(n.folio).padStart(2, "0")}
            </span>
            <div className={styles.body}>
              <p className={styles.date}>{n.date}</p>
              <h3 className={styles.heading}>{n.title}</h3>
              <p className={styles.text}>{n.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Spread>
  );
}
