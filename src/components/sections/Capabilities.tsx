import { coreCapabilities, languages } from "@/content/capabilities";
import { Spread } from "@/components/magazine/Spread";
import { OnDemand } from "./OnDemand";
import styles from "./Capabilities.module.css";

export function Capabilities() {
  return (
    <Spread
      id="capacidades"
      title={
        <>
          Herramientas <em>de todos los días</em>
        </>
      }
      aside={
        <div className={styles.langs}>
          <h3 className={styles.h}>Idiomas</h3>
          <ul className={styles.list}>
            {languages.map((l) => (
              <li key={l.name}>
                {l.name}, {l.level.toLowerCase()}.
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <h3 className={styles.h}>Lo que uso a diario</h3>
      <p className={styles.core}>
        {coreCapabilities.map((c) => (c.learning ? `${c.name} (lo estoy aprendiendo)` : c.name)).join(", ")}.
      </p>
      <OnDemand />
    </Spread>
  );
}
