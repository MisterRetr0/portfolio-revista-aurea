import styles from "./Marquee.module.css";

/** Marquesina girada −2° con una frase real repetida. Decorativa: la velocidad y la dirección dependen del scroll. */
export function Marquee({ text }: { text: string }) {
  const half = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className={styles.item}>
      {text}
    </span>
  ));
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.band} data-marquee>
        <div className={styles.track} data-track>
          <div className={styles.half}>{half}</div>
          <div className={styles.half}>{half}</div>
        </div>
      </div>
    </div>
  );
}
