import styles from "./Grano.module.css";

/**
 * "Grano": personaje original. Granito de café antropomorfo en silueta plana,
 * brazos de manguera, guantes blancos, ojos "pie-cut" y sombrero de copa bajo.
 * Animación (bamboleo, saludo, parpadeo) solo con CSS transform; sin JS.
 */
export function Grano({ className = "", title = "Grano, el granito de café, saludando" }: { className?: string; title?: string }) {
  return (
    <svg
      className={`${styles.grano} ${className}`}
      viewBox="0 0 200 260"
      role="img"
      aria-label={title}
      focusable="false"
    >
      <g className={styles.sway}>
        {/* piernas de manguera y zapatos */}
        <path d="M84 206 C82 226 78 236 70 244" className={styles.hose} />
        <path d="M116 206 C118 226 122 236 130 244" className={styles.hose} />
        <ellipse cx="60" cy="249" rx="15" ry="7" className={styles.fill} />
        <ellipse cx="140" cy="249" rx="15" ry="7" className={styles.fill} />

        {/* brazo izquierdo caído */}
        <path d="M54 150 C32 158 24 182 36 196" className={styles.hose} />
        <g className={styles.glove}>
          <circle cx="36" cy="200" r="11" />
          <circle cx="26" cy="206" r="4.5" />
          <circle cx="34" cy="212" r="4.5" />
          <circle cx="43" cy="211" r="4.5" />
        </g>

        {/* cuerpo: grano de café */}
        <ellipse cx="100" cy="150" rx="50" ry="62" className={styles.fill} />
        <path d="M100 92 C80 126 122 170 100 212" className={styles.crease} />

        {/* ojos pie-cut */}
        <g className={styles.eyes}>
          <circle cx="82" cy="140" r="12" className={styles.eyeWhite} />
          <circle cx="118" cy="140" r="12" className={styles.eyeWhite} />
          <circle cx="84" cy="141" r="7" className={styles.fill} />
          <circle cx="120" cy="141" r="7" className={styles.fill} />
          <path d="M84 141 L91 136 L91 141 Z" className={styles.eyeWhite} />
          <path d="M120 141 L127 136 L127 141 Z" className={styles.eyeWhite} />
        </g>
        <path d="M88 168 C96 176 104 176 112 168" className={styles.smile} />

        {/* sombrero de copa bajo */}
        <ellipse cx="100" cy="94" rx="36" ry="7" className={styles.fill} />
        <rect x="78" y="68" width="44" height="26" rx="4" className={styles.fill} />
        <rect x="78" y="82" width="44" height="6" className={styles.band} />

        {/* brazo derecho saludando */}
        <g className={styles.wave}>
          <path d="M146 146 C170 134 178 112 166 96" className={styles.hose} />
          <g className={styles.glove}>
            <circle cx="165" cy="90" r="11" />
            <circle cx="154" cy="84" r="4.5" />
            <circle cx="164" cy="77" r="4.5" />
            <circle cx="175" cy="81" r="4.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}
