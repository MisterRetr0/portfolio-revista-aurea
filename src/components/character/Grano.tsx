import styles from "./Grano.module.css";

function Hose({ d }: { d: string }) {
  return (
    <>
      <path d={d} className={styles.hoseOut} />
      <path d={d} className={styles.hoseIn} />
    </>
  );
}

function Glove({ x, y, side }: { x: number; y: number; side: 1 | -1 }) {
  return (
    <g className={styles.glove}>
      <circle cx={x} cy={y} r="11" />
      <circle cx={x - 8 * side} cy={y + 10} r="4.5" />
      <circle cx={x} cy={y + 13} r="4.5" />
      <circle cx={x + 8 * side} cy={y + 10} r="4.5" />
      <circle cx={x + 13 * side} cy={y + 1} r="4.5" />
    </g>
  );
}

/**
 * "Grano" v2: granito de café de manguera de goma, original. Camina en el sitio (un paso cada 987 ms),
 * parpadea y saluda al pasar el cursor. Colores solo con variables (--grano-*). Animación con CSS transform.
 */
export function Grano({ className = "", title = "Grano, el granito de café, caminando", back = false }: { className?: string; title?: string; back?: boolean }) {
  return (
    <svg className={`${styles.grano} ${className}`} viewBox="0 0 240 300" role="img" aria-label={title} focusable="false">
      <ellipse cx="120" cy="287" rx="62" ry="8" className={styles.shadow} />

      {/* piernas y zapatones */}
      <g className={styles.legL}>
        <Hose d="M105 222 C104 242 106 256 108 268" />
        <ellipse cx="120" cy="277" rx="22" ry="9" className={styles.shoe} />
      </g>
      <g className={styles.legR}>
        <Hose d="M135 222 C136 242 134 256 132 268" />
        <ellipse cx="148" cy="277" rx="22" ry="9" className={styles.shoe} />
      </g>

      <g className={styles.bob}>
        {/* brazo izquierdo */}
        <g className={styles.armL}>
          <Hose d="M68 150 C46 160 40 186 46 204" />
          <Glove x={46} y={212} side={-1} />
        </g>

        {/* cuerpo: grano de café, con segundo trazo para el grosor de tinta */}
        <ellipse cx="122" cy="162" rx="58" ry="70" className={styles.misreg} />
        <ellipse cx="123" cy="163" rx="58" ry="70" className={styles.inkShift} />
        <ellipse cx="120" cy="160" rx="58" ry="70" className={styles.body} />
        <ellipse cx="120" cy="160" rx="58" ry="70" className={`${styles.boil} ${styles.b1}`} />
        <ellipse cx="121" cy="159" rx="59" ry="69" className={`${styles.boil} ${styles.b2}`} />
        <ellipse cx="119" cy="161" rx="57" ry="71" className={`${styles.boil} ${styles.b3}`} />
        <path d="M120 96 C98 138 142 190 120 228" className={styles.crease} />
        {!back && (<>
        <g className={styles.freckles}>
          <circle cx="80" cy="172" r="1.8" />
          <circle cx="88" cy="177" r="1.8" />
          <circle cx="82" cy="181" r="1.8" />
          <circle cx="160" cy="172" r="1.8" />
          <circle cx="152" cy="177" r="1.8" />
          <circle cx="158" cy="181" r="1.8" />
        </g>

        {/* ojos pie-cut */}
        <g className={styles.eyes}>
          <circle cx="98" cy="150" r="15" className={styles.paper} />
          <circle cx="142" cy="150" r="15" className={styles.paper} />
          <circle cx="102" cy="152" r="8.5" className={styles.pupil} />
          <circle cx="146" cy="152" r="8.5" className={styles.pupil} />
          <path d="M102 152 L112 143 L112 152 Z" className={styles.paper} />
          <path d="M146 152 L156 143 L156 152 Z" className={styles.paper} />
        </g>

        {/* sonrisa abierta */}
        <path d="M96 184 Q120 218 144 184 Z" className={styles.mouth} />
        <ellipse cx="120" cy="198" rx="10" ry="5" className={styles.tongue} />
        </>)}

        {/* sombrero de ala corta con cinta */}
        <rect x="92" y="72" width="56" height="30" rx="7" className={styles.hat} />
        <rect x="92" y="90" width="56" height="8" className={styles.band} />
        <path d="M146 94 L162 100 L150 104 Z" className={styles.band} />
        <ellipse cx="120" cy="102" rx="44" ry="8" className={styles.hat} />

        {/* brazo derecho */}
        <g className={styles.armR}>
          <Hose d="M172 150 C194 160 200 186 194 204" />
          <Glove x={194} y={212} side={1} />
        </g>
      </g>
    </svg>
  );
}
