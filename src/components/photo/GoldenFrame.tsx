import Image from "next/image";
import type { Framing, Orientation } from "@/types";
import { FRAMINGS } from "./framings";
import styles from "./GoldenFrame.module.css";

interface GoldenFrameProps {
  framing: Framing;
  orientation?: Orientation;
  src?: string;
  alt?: string;
  compact?: boolean;
}

const SPIRAL = "M0 1000 A1000 1000 0 0 1 1000 0 A618 618 0 0 1 1618 618 A382 382 0 0 1 1236 1000 A236 236 0 0 1 1000 764 A146 146 0 0 1 1146 618";

/** Marco en razón 1:1.618 con guías áureas cuando no hay foto. */
export function GoldenFrame({ framing, orientation = "horizontal", src, alt = "", compact }: GoldenFrameProps) {
  const preset = FRAMINGS[framing];
  const vertical = orientation === "vertical";
  const W = vertical ? 1000 : 1618;
  const H = vertical ? 1618 : 1000;
  const px = (v: number) => (v / 100) * W;
  const py = (v: number) => (v / 100) * H;
  const { subject, air } = preset;

  return (
    <figure className={`${styles.frame} ${vertical ? styles.vertical : styles.horizontal}`}>
      <div className={styles.box}>
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 987px) 38vw, 90vw" className={styles.img} />
        ) : (
          <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={`Guía de encuadre ${preset.label}`} focusable="false">
            <rect x={px(air.x)} y={py(air.y)} width={px(air.w)} height={py(air.h)} className={styles.air} />
            {[38.2, 61.8].map((p) => (
              <g key={p} className={styles.guide}>
                <line x1={px(p)} y1="0" x2={px(p)} y2={H} />
                <line x1="0" y1={py(p)} x2={W} y2={py(p)} />
              </g>
            ))}
            <g transform={vertical ? "translate(1000 0) rotate(90)" : undefined}>
              <path d={SPIRAL} className={styles.spiral} />
            </g>
            <circle cx={px(subject.x)} cy={py(subject.y)} r={compact ? 34 : 24} className={styles.subject} />
            <circle cx={px(subject.x)} cy={py(subject.y)} r={compact ? 10 : 7} className={styles.dot} />
            <rect x="2" y="2" width={W - 4} height={H - 4} className={styles.border} />
          </svg>
        )}
      </div>
      <figcaption className={styles.caption}>
        <strong>{preset.label}.</strong> {preset.caption.replace(/^[^:]+:\s*/, "")}
      </figcaption>
    </figure>
  );
}
