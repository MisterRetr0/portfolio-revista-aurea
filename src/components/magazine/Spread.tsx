import styles from "./Spread.module.css";

interface SpreadProps {
  id: string;
  folio: string;
  title: string;
  kicker?: string;
  /** Invierte 61.8/38.2 → 38.2/61.8 */
  inverted?: boolean;
  below?: boolean;
  children: React.ReactNode;
  aside?: React.ReactNode;
}

/** Pliego editorial: rejilla áurea 1.618fr / 1fr. */
export function Spread({ id, folio, title, kicker, inverted, below, children, aside }: SpreadProps) {
  return (
    <section
      id={id}
      data-section={id}
      aria-labelledby={`${id}-t`}
      className={`${styles.spread} ${below ? "below-fold" : ""}`}
    >
      <header className={styles.head} data-reveal>
        <span className={styles.folio}>{folio}</span>
        {kicker && <span className={styles.kicker}>{kicker}</span>}
        <h2 id={`${id}-t`} className={styles.title}>
          {title}
        </h2>
      </header>
      <div className={`${styles.grid} ${inverted ? styles.inverted : ""}`}>
        <div className={styles.major}>{children}</div>
        {aside && <aside className={styles.minor}>{aside}</aside>}
      </div>
    </section>
  );
}
