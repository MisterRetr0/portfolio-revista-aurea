import { GoldenFrame } from "./GoldenFrame";
import { FRAMING_ORDER } from "./framings";
import styles from "./ContactSheet.module.css";

/** Hoja de contacto: los 6 encuadres con guías áureas (colapsable). */
export function ContactSheet() {
  return (
    <details className={styles.sheet}>
      <summary className={styles.summary}>Hoja de contacto: 6 encuadres áureos</summary>
      <div className={styles.grid}>
        {FRAMING_ORDER.map((f) => (
          <GoldenFrame key={f} framing={f} compact />
        ))}
      </div>
    </details>
  );
}
