"use client";

import { useMood } from "./MoodProvider";
import { MOOD_LABELS } from "./MoodDial";
import styles from "./MoodStatus.module.css";

const SOURCE_TEXT: Record<string, string> = {
  weather: "según el clima de tu zona",
  time: "según tu hora local",
  "manual-default": "por defecto",
  manual: "elegido por ti",
};

/** Estado del mood y acciones secundarias (ubicación exacta, volver al automático), en el pie. */
export function MoodStatus() {
  const { mood, source, city, locating, locationError, resetAuto, requestExactLocation } = useMood();
  return (
    <div className={styles.wrap}>
      <p className={styles.status} aria-live="polite">
        Ahora se muestra el mood {MOOD_LABELS[mood].long}, {SOURCE_TEXT[source] ?? ""}
        {city && source === "weather" ? ` (${city})` : ""}.
      </p>
      <p className={styles.actions}>
        <button type="button" className={styles.link} onClick={requestExactLocation} disabled={locating}>
          {locating ? "Buscando…" : "Usar mi ubicación exacta"}
        </button>
        {source === "manual" && (
          <button type="button" className={styles.link} onClick={resetAuto}>
            Volver al automático
          </button>
        )}
      </p>
      {locationError && (
        <p className={styles.error} role="status">
          {locationError}
        </p>
      )}
    </div>
  );
}
