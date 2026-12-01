import styles from "./Spread.module.css";

interface SpreadProps {
  id: string;
  title: React.ReactNode;
  /** Pliego sin columna lateral: todo el ancho para el contenido. */
  children: React.ReactNode;
  aside?: React.ReactNode;
  /** Fondo alterno (--bg-2). */
  alt?: boolean;
  className?: string;
}

/** Pliego editorial: titular en Anton y, si hay lateral, retícula áurea 1.618fr / 1fr. Se revela por pliego. */
export function Spread({ id, title, alt, className = "", children, aside }: SpreadProps) {
  return (
    <section
      id={id}
      data-section={id}
      aria-labelledby={`${id}-t`}
      className={`${styles.spread} ${alt ? styles.alt : ""} ${className}`}
      data-reveal
    >
      <h2 id={`${id}-t`} className={styles.title} data-lines>
        {title}
      </h2>
      <div className={`${styles.grid} ${aside ? styles.two : ""}`}>
        <div className={styles.major}>{children}</div>
        {aside && <aside className={styles.minor}>{aside}</aside>}
      </div>
    </section>
  );
}
