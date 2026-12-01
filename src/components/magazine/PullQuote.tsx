import styles from "./PullQuote.module.css";

/** Nota del editor / cita destacada (Special Elite solo aquí). */
export function PullQuote({ children, cite }: { children: React.ReactNode; cite?: string }) {
  return (
    <figure className={styles.quote}>
      <blockquote className={styles.text}>{children}</blockquote>
      {cite && <figcaption className={styles.cite}>{cite}</figcaption>}
    </figure>
  );
}
