import { coreCapabilities, languages } from "@/content/capabilities";
import { Spread } from "@/components/magazine/Spread";
import { OnDemand } from "./OnDemand";
import styles from "./Capabilities.module.css";

export function Capabilities() {
  return (
    <Spread
      id="capacidades"
      folio="05"
      kicker="Capacidades"
      title="Lo que uso a diario"
      inverted
      below
      aside={
        <div data-reveal>
          <h3 className={styles.h}>Idiomas</h3>
          <ul className={styles.langs}>
            {languages.map((l) => (
              <li key={l.name}>
                <span>{l.name}</span>
                <span
                  className={styles.seg}
                  role="img"
                  aria-label={`${l.name}: ${l.level}`}
                >
                  {Array.from({ length: l.segments }, (_, i) => (
                    <i key={i} data-on={i < l.filled} />
                  ))}
                </span>
                <span className={styles.level}>{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <ul className={styles.chips} data-reveal>
        {coreCapabilities.map((c) => (
          <li key={c.name} className={styles.chip}>
            {c.name}
            {c.learning && <span className={styles.learning}>aprendiendo</span>}
          </li>
        ))}
      </ul>
      <OnDemand />
    </Spread>
  );
}
