import Image from "next/image";
import type { Framing, Orientation } from "@/types";
import { FRAMINGS, subjectOf } from "./framings";
import { SPIRAL_PATH, SPIRAL_RECTS, SPIRAL_TRANSFORM } from "./spiral";
import styles from "./GoldenFrame.module.css";

interface GoldenFrameProps {
  framing: Framing;
  orientation?: Orientation;
  src?: string;
  alt?: string;
  compact?: boolean;
  /** Atributo data-parallax para el movimiento ligero del pliego. */
  parallax?: boolean;
}

/** Marco 1.618:1 con la guía del encuadre (cuadrícula φ, perspectiva o espiral). Con foto real la guía se oculta. */
export function GoldenFrame({ framing, orientation = "horizontal", src, alt = "", compact, parallax }: GoldenFrameProps) {
  const preset = FRAMINGS[framing];
  const vertical = orientation === "vertical";
  const W = vertical ? 1000 : 1618;
  const H = vertical ? 1618 : 1000;
  const px = (v: number) => (v / 100) * W;
  const py = (v: number) => (v / 100) * H;
  const { air } = preset;
  const subject = subjectOf(preset);
  const spiralTransform = SPIRAL_TRANSFORM[preset.rot];
  const wrap = vertical ? "translate(1000 0) rotate(90)" : undefined;

  return (
    <figure className={`${styles.frame} ${vertical ? styles.vertical : styles.horizontal}`}>
      <div className={styles.box}>
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 987px) 38vw, 90vw" className={styles.img} />
        ) : (
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className={styles.svg}
            role="img"
            aria-label={`Guía de encuadre ${preset.label}`}
            focusable="false"
            data-parallax={parallax ? "" : undefined}
          >
            <rect x={px(air.x)} y={py(air.y)} width={px(air.w)} height={py(air.h)} className={styles.air} />
            {preset.guide === "grid" &&
              [38.2, 61.8].map((p) => (
                <g key={p} className={styles.guide}>
                  <line x1={px(p)} y1="0" x2={px(p)} y2={H} />
                  <line x1="0" y1={py(p)} x2={W} y2={py(p)} />
                </g>
              ))}
            {preset.guide === "perspective" && (
              <g className={styles.guide}>
                {[
                  [0, 0],
                  [W, 0],
                  [0, H],
                  [W, H],
                  [W / 2, 0],
                  [W / 2, H],
                  [0, H / 2],
                  [W, H / 2],
                ].map(([x, y]) => (
                  <line key={`${x}-${y}`} x1={x} y1={y} x2={W / 2} y2={H / 2} />
                ))}
              </g>
            )}
            {preset.guide === "spiral" && (
              <g transform={wrap}>
                <g transform={spiralTransform}>
                  {SPIRAL_RECTS.map(([x, y, w, h]) => (
                    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} className={styles.sq} />
                  ))}
                  <path d={SPIRAL_PATH} className={styles.spiral} />
                </g>
              </g>
            )}
            <circle cx={px(subject.x)} cy={py(subject.y)} r={compact ? 34 : 24} className={styles.subject} />
            <circle cx={px(subject.x)} cy={py(subject.y)} r={compact ? 10 : 7} className={styles.dot} />
          </svg>
        )}
      </div>
      <figcaption className={styles.caption}>
        <strong>{preset.label}.</strong> {preset.caption.replace(/^[^:]+:\s*/, "")}
      </figcaption>
    </figure>
  );
}
