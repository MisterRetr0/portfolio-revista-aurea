"use client";

import { useRef } from "react";
import { MOODS, type Mood } from "@/types";
import { useMood } from "./MoodProvider";
import styles from "./MoodDial.module.css";

export const MOOD_LABELS: Record<Mood, { short: string; long: string; angle: number }> = {
  "amber-day": { short: "Día", long: "Imprenta", angle: -60 },
  "liminal-green": { short: "Niebla", long: "Club verde", angle: 0 },
  "jazz-night": { short: "Noche", long: "Club azul", angle: 60 },
};

/** Tres botones de texto (radiogroup) para elegir el mood; el activo va subrayado. */
export function MoodSelector() {
  const { mood, setManualMood } = useMood();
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
          aria-label={`${MOOD_LABELS[m].short}, ${MOOD_LABELS[m].long}`}
          tabIndex={mood === m ? 0 : -1}
          className={styles.option}
          data-active={mood === m}
          onClick={() => setManualMood(m)}
        >
          {MOOD_LABELS[m].short}
        </button>
      ))}
    </div>
  );
}

/** Arco tipo manómetro (≤ 89px) cuya aguja rota con transform según el mood. */
export function MoodGauge() {
  const { mood } = useMood();
  return (
    <svg className={styles.gauge} viewBox="0 0 160 96" aria-hidden="true" focusable="false">
      <path d="M14 88 A66 66 0 0 1 146 88" fill="none" stroke="currentColor" strokeWidth="3" />
      {[-60, 0, 60].map((a) => (
        <line key={a} x1="80" y1="24" x2="80" y2="10" stroke="currentColor" strokeWidth="4" transform={`rotate(${a} 80 88)`} />
      ))}
      <g className={styles.needle} style={{ transform: `rotate(${MOOD_LABELS[mood].angle}deg)` }}>
        <line x1="80" y1="88" x2="80" y2="30" stroke="var(--accent-text)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <circle cx="80" cy="88" r="8" fill="var(--accent-text)" />
    </svg>
  );
}
