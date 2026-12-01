import { Grano } from "@/components/character/Grano";
import styles from "./Corridor.module.css";

/*
 * Pasillo liminal en perspectiva de un punto. Punto de fuga en (800, 500), el centro exacto del viewBox.
 * A profundidad s (1 = cerca, 0 = infinito) la sección del pasillo mide 1600·s × 1000·s centrada en el punto de fuga.
 */
const VX = 800;
const VY = 500;
const S_END = 0.14;
const DEPTHS = [0.9, 0.72, 0.58, 0.46, 0.37, 0.3, 0.24, 0.19];
const LAMP_DEPTHS = [0.82, 0.6, 0.44, 0.32, 0.24, 0.18];
const SIDE_DOORS: [number, number][] = [
  [0.66, 0.48],
  [0.34, 0.26],
  [0.21, 0.165],
];
const FRACTIONS = [0.25, 0.5, 0.75, 1];

const x = (s: number, side: 1 | -1) => VX + side * 800 * s;
const yTop = (s: number) => VY - 500 * s;
const yBot = (s: number) => VY + 500 * s;
const points = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");

const NODES: [number, number][] = [
  [790, 506],
  [802, 516],
  [813, 497],
  [822, 524],
  [808, 487],
];
const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [0, 4],
  [2, 3],
];

/** Pasillo con puertas laterales, lámparas de techo y, al fondo, la puerta blanca que se abre al prado. */
export function Corridor() {
  return (
    <section id="horizonte" data-section="horizonte" data-corridor aria-label="Un pasillo que termina en una puerta" className={styles.corridor}>
      <div className={styles.world} data-world aria-hidden="true">
        {/* Capa 1: paredes, techo, suelo, líneas de fuga y puertas laterales cerradas */}
        <svg className={styles.layer} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
          <polygon points={points([[0, 0], [1600, 0], [x(S_END, 1), yTop(S_END)], [x(S_END, -1), yTop(S_END)]])} className={styles.ceiling} />
          <polygon points={points([[0, 1000], [1600, 1000], [x(S_END, 1), yBot(S_END)], [x(S_END, -1), yBot(S_END)]])} className={styles.floor} />
          <polygon points={points([[0, 0], [x(S_END, -1), yTop(S_END)], [x(S_END, -1), yBot(S_END)], [0, 1000]])} className={styles.wall} />
          <polygon points={points([[1600, 0], [x(S_END, 1), yTop(S_END)], [x(S_END, 1), yBot(S_END)], [1600, 1000]])} className={styles.wall} />
          <g className={styles.lines}>
            {DEPTHS.map((s) => (
              <g key={s}>
                <line x1={x(s, -1)} y1={yBot(s)} x2={x(s, 1)} y2={yBot(s)} />
                <line x1={x(s, -1)} y1={yTop(s)} x2={x(s, 1)} y2={yTop(s)} />
                <line x1={x(s, -1)} y1={yTop(s)} x2={x(s, -1)} y2={yBot(s)} />
                <line x1={x(s, 1)} y1={yTop(s)} x2={x(s, 1)} y2={yBot(s)} />
              </g>
            ))}
            {FRACTIONS.flatMap((f) =>
              ([-1, 1] as const).flatMap((side) => [
                <line key={`f${f}${side}`} x1={VX + side * 800 * f} y1="1000" x2={VX + side * 112 * f} y2={yBot(S_END)} />,
                <line key={`c${f}${side}`} x1={VX + side * 800 * f} y1="0" x2={VX + side * 112 * f} y2={yTop(S_END)} />,
              ]),
            )}
          </g>
          {SIDE_DOORS.flatMap(([s1, s2]) =>
            ([-1, 1] as const).map((side) => (
              <polygon
                key={`${s1}${side}`}
                points={points([
                  [x(s1, side), yBot(s1)],
                  [x(s2, side), yBot(s2)],
                  [x(s2, side), VY - 250 * s2],
                  [x(s1, side), VY - 250 * s1],
                ])}
                className={styles.sideDoor}
              />
            )),
          )}
        </svg>

        {/* Capa 2: lámparas de techo que se repiten hacia el fondo */}
        <svg className={styles.layer} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <radialGradient id="corridor-halo">
              <stop offset="0" style={{ stopColor: "var(--glow)", stopOpacity: 0.5 }} />
              <stop offset="1" style={{ stopColor: "var(--glow)", stopOpacity: 0 }} />
            </radialGradient>
          </defs>
          {LAMP_DEPTHS.map((s) => (
            <g key={s}>
              <circle cx={VX} cy={yTop(s) + 60 * s} r={170 * s} fill="url(#corridor-halo)" />
              <line x1={VX} y1={yTop(s)} x2={VX} y2={yTop(s) + 30 * s} className={styles.cord} />
              <circle cx={VX} cy={yTop(s) + 60 * s} r={34 * s} className={styles.bulb} />
            </g>
          ))}
        </svg>

        {/* Capa 3: pared del fondo, puerta blanca y el prado que se ve al abrirla */}
        <svg className={styles.layer} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <linearGradient id="corridor-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--meadow-sky-2)" }} />
              <stop offset="1" style={{ stopColor: "var(--meadow-sky)" }} />
            </linearGradient>
            <linearGradient id="corridor-grass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--meadow-grass)" }} />
              <stop offset="1" style={{ stopColor: "var(--meadow-grass-2)" }} />
            </linearGradient>
            <clipPath id="corridor-net-clip">
              <rect data-netclip x="770" y="462" width="60" height="108" className={styles.netClip} />
            </clipPath>
          </defs>
          <rect x={x(S_END, -1)} y={yTop(S_END)} width={224} height={140} className={styles.back} />
          <rect x="765" y="457" width="70" height="113" className={styles.frame} />
          <g data-meadow-light className={styles.meadow}>
            <rect x="770" y="462" width="60" height="68" fill="url(#corridor-sky)" />
            <rect x="770" y="530" width="60" height="40" fill="url(#corridor-grass)" />
            <g clipPath="url(#corridor-net-clip)" className={styles.net}>
              {EDGES.map(([a, b]) => (
                <line key={`${a}${b}`} x1={NODES[a]![0]} y1={NODES[a]![1]} x2={NODES[b]![0]} y2={NODES[b]![1]} />
              ))}
              {NODES.map(([cx, cy]) => (
                <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="1.8" />
              ))}
            </g>
          </g>
          <g data-leaf className={styles.leaf}>
            <rect x="770" y="462" width="60" height="108" />
            <circle cx="822" cy="518" r="2" className={styles.knob} />
          </g>
        </svg>
      </div>

      <div className={styles.walker} data-walker>
        <Grano back title="Grano caminando de espaldas hacia la puerta" />
      </div>

      <p className={styles.caption} data-caption>
        Al fondo del pasillo está hacia donde voy: las redes neuronales y la neurociencia.
      </p>
    </section>
  );
}
