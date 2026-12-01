import styles from "./Folio.module.css";

/** Etiqueta de folio / sello en mono. */
export function Folio({ children, stamp }: { children: React.ReactNode; stamp?: boolean }) {
  return <span className={stamp ? styles.stamp : styles.folio}>{children}</span>;
}
