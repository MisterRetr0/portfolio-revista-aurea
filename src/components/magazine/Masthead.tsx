import { Edition } from "./Edition";
import styles from "./Masthead.module.css";

export function Masthead() {
  return (
    <header className={styles.masthead}>
      <p className={styles.line}>
        <span className={styles.title}>REVISTA ÁUREA</span>
        <span aria-hidden="true">·</span>
        <span>Nº 01</span>
        <span aria-hidden="true">·</span>
        <span className={styles.edition}>
          Edición <Edition />
        </span>
      </p>
    </header>
  );
}
