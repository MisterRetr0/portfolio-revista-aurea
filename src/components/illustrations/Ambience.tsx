import styles from "./Ambience.module.css";

/**
 * Humo (Club verde) y lámparas globo (Club azul). Se pintan todos y el CSS muestra
 * el que corresponde al mood; solo se animan opacity y transform.
 */
export function Ambience({ id, lamps = 3, smoke = true }: { id: string; lamps?: 2 | 3; smoke?: boolean }) {
  const xs = lamps === 3 ? [18, 52, 84] : [30, 72];
  return (
    <div className={styles.wrap} aria-hidden="true">
      {smoke && (
        <div className={styles.smoke}>
          <span className={styles.s1} />
          <span className={styles.s2} />
          <span className={styles.s3} />
        </div>
      )}
      <svg className={styles.lamps} viewBox="0 0 100 40" preserveAspectRatio="xMidYMin slice" focusable="false">
        <defs>
          <radialGradient id={`halo-${id}`}>
            <stop offset="0" style={{ stopColor: "var(--glow)", stopOpacity: 0.55 }} />
            <stop offset="1" style={{ stopColor: "var(--glow)", stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        {xs.map((x, i) => {
          const y = 12 + (i % 2) * 5;
          return (
            <g key={x} data-lamp data-ox={x}>
              <line x1={x} y1="0" x2={x} y2={y - 2.6} className={styles.cord} />
              <circle cx={x} cy={y} r="10" fill={`url(#halo-${id})`} className={styles.halo} style={{ animationDelay: `${i * 1.3}s` }} />
              <circle cx={x} cy={y} r="2.6" className={styles.bulb} />
              <circle cx={x} cy={y} r="2.6" className={`${styles.ring} ${styles.r1}`} />
              <circle cx={x + 0.15} cy={y - 0.1} r="2.75" className={`${styles.ring} ${styles.r2}`} />
              <circle cx={x - 0.15} cy={y + 0.1} r="2.45" className={`${styles.ring} ${styles.r3}`} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
