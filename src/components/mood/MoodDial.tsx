"use client";

import { useRef } from "react";
import { MOODS, type Mood } from "@/types";
import { useMood } from "./MoodProvider";
import styles from "./MoodDial.module.css";

const LABELS: Record<Mood, { short: string; long: string; angle: number }> = {
  "amber-day": { short: "Día", long: "Ámbar cálido", angle: -60 },
  "liminal-green": { short: "Niebla", long: "Verde liminal", angle: 0 },
  "jazz-night": { short: "Noche", long: "Jazz nocturno", angle: 60 },
};

const SOURCE_TEXT: Record<string, string> = {
  weather: "según el clima de tu zona",
  time: "según tu hora local",
  "manual-default": "por defecto",
  manual: "elegido por ti",
};

export function MoodDial() {
  const { mood, source, city, locating, locationError, setManualMood, resetAuto, requestExactLocation } = useMood();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const i = MOODS.indexOf(mood);
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % MOODS.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + MOODS.length) % MOODS.length;
    else return;
    e.preventDefault();
    const m = MOODS[next] as Mood;
    setManualMood(m);
    refs.current[m]?.focus();
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.dial}>
        <svg className={styles.face} viewBox="0 0 160 96" aria-hidden="true" focusable="false">
          <path d="M14 88 A66 66 0 0 1 146 88" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".5" />
          {[-60, 0, 60].map((a) => (
            <line
              key={a}
              x1="80"
              y1="22"
              x2="80"
              y2="12"
              stroke="currentColor"
              strokeWidth="2"
              transform={`rotate(${a} 80 88)`}
            />
          ))}
          <g className={styles.needle} style={{ transform: `rotate(${LABELS[mood].angle}deg)` }}>
            <line x1="80" y1="88" x2="80" y2="26" stroke="var(--accent-text)" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="80" cy="88" r="6" fill="var(--accent-text)" />
        </svg>
        <div role="radiogroup" aria-label="Mood de la revista" className={styles.options} onKeyDown={onKeyDown}>
          {MOODS.map((m) => (
            <button
              key={m}
              ref={(el) => {
                refs.current[m] = el;
              }}
              type="button"
              role="radio"
              aria-checked={mood === m}
              aria-label={`${LABELS[m].short}: ${LABELS[m].long}`}
              tabIndex={mood === m ? 0 : -1}
              className={styles.option}
              data-active={mood === m}
              onClick={() => setManualMood(m)}
            >
              {LABELS[m].short}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.status} aria-live="polite">
        {LABELS[mood].long} · {SOURCE_TEXT[source] ?? ""}
        {city && source === "weather" ? ` (${city})` : ""}
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.link} onClick={requestExactLocation} disabled={locating}>
          {locating ? "Buscando…" : "Usar mi ubicación exacta"}
        </button>
        {source === "manual" && (
          <button type="button" className={styles.link} onClick={resetAuto}>
            Volver al automático
          </button>
        )}
      </div>
      {locationError && (
        <p className={styles.error} role="status">
          {locationError}
        </p>
      )}
    </div>
  );
}
