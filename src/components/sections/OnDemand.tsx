import { onDemand } from "@/content/capabilities";
import styles from "./OnDemand.module.css";

/** Capa "Solo si preguntan": fichas de archivo <details>, colapsadas por defecto. */
export function OnDemand() {
  return (
    <div className={styles.wrap} data-reveal>
      <p className={styles.label}>Solo si preguntan</p>
      <details className={styles.card}>
        <summary className={styles.summary}>{onDemand.soft.title}</summary>
        <div className={styles.body}>
          <ul className={styles.list}>
            {onDemand.soft.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <ul className={`${styles.list} ${styles.discreet}`}>
            {onDemand.soft.discreet.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </details>
      <details className={styles.card}>
        <summary className={styles.summary}>{onDemand.tools.title}</summary>
        <div className={styles.body}>
          <ul className={styles.tags}>
            {onDemand.tools.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );
}
