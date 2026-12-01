import { colophon } from "@/content/profile";
import { ContactSheet } from "@/components/photo/ContactSheet";
import { MoodStatus } from "@/components/mood/MoodStatus";
import styles from "./Colophon.module.css";

export function Colophon() {
  return (
    <footer id="colofon" className={styles.colophon} aria-labelledby="colofon-t">
      <h2 id="colofon-t" className={styles.title} data-lines>
        Colofón
      </h2>
      <div className={styles.cols}>
        <div>
          <p>
            <strong>Hecho con:</strong> {colophon.stack}.
          </p>
          <p>
            <strong>Tipografía:</strong> {colophon.fonts}.
          </p>
          <p>
            <strong>Proporción:</strong> razón áurea (1.618), espaciado Fibonacci y encuadres 1:1.618.
          </p>
          <p>
            Añade <code>?guias=1</code> a la dirección para ver la cuadrícula φ y la espiral de cada pliego.
          </p>
        </div>
        <div>
          <h3 className={styles.sub}>Privacidad de la telemetría</h3>
          <p>
            <strong>Se mide:</strong> {colophon.privacy.measured.join("; ")}.
          </p>
          <p>
            <strong>No se mide:</strong> {colophon.privacy.notMeasured.join("; ")}.
          </p>
          <p>{colophon.privacy.dnt}</p>
          <h3 className={styles.sub}>Mood</h3>
          <MoodStatus />
        </div>
      </div>
      <ContactSheet />
      <p className={styles.small}>Personaje «Grano»: diseño original para este portafolio.</p>
    </footer>
  );
}
