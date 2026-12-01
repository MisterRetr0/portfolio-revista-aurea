import { profile } from "@/content/profile";
import { AmbientCanvas } from "@/components/mood/AmbientCanvas";
import { MoodDial } from "@/components/mood/MoodDial";
import { Grano } from "@/components/character/Grano";
import { Folio } from "@/components/magazine/Folio";
import styles from "./Hero.module.css";

const SPIRAL = "M0 1000 A1000 1000 0 0 1 1000 0 A618 618 0 0 1 1618 618 A382 382 0 0 1 1236 1000 A236 236 0 0 1 1000 764 A146 146 0 0 1 1146 618";

export function Hero() {
  return (
    <section id="portada" data-section="portada" aria-labelledby="portada-t" className={styles.hero}>
      <AmbientCanvas />
      <svg className={styles.spiral} viewBox="0 0 1618 1000" aria-hidden="true" focusable="false" preserveAspectRatio="xMaxYMid meet">
        <path d={SPIRAL} fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
      <div className={styles.inner}>
        <div className={styles.copy} data-reveal>
          <Folio>01 · Portada</Folio>
          <p className={styles.name}>{profile.name}</p>
          <h1 id="portada-t" className={styles.title}>
            {profile.headline}
          </h1>
          <p className={styles.tagline}>{profile.tagline}</p>
          <p className={styles.lede}>{profile.horizon}</p>
          <p className={styles.place}>{profile.location}</p>
          <div className={styles.cta}>
            <a className={styles.btn} href="#proyectos">
              Ver proyectos
            </a>
            <a className={styles.btnGhost} href="#contacto">
              Escribirme
            </a>
          </div>
        </div>
        <div className={styles.side} data-reveal style={{ "--i": 2 } as React.CSSProperties}>
          <Grano />
          <MoodDial />
        </div>
      </div>
    </section>
  );
}
