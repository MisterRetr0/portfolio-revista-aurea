import { onDemand } from "@/content/capabilities";
import styles from "./OnDemand.module.css";

/** Dos <details> sin cajas, colapsados por defecto. */
export function OnDemand() {
  return (
    <div className={styles.wrap}>
      <details className={styles.item}>
        <summary className={styles.summary}>{onDemand.soft.title}</summary>
        <div className={styles.body}>
          <ul className={styles.list}>
            {[...onDemand.soft.items, ...onDemand.soft.discreet].map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </details>
      <details className={styles.item}>
        <summary className={styles.summary}>{onDemand.tools.title}</summary>
        <div className={styles.body}>
          <p>{onDemand.tools.items.join(", ")}.</p>
        </div>
      </details>
    </div>
  );
}
