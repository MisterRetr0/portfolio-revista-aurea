import { profile } from "@/content/profile";
import { Edition } from "@/components/magazine/Edition";
import { MoodGauge } from "@/components/mood/MoodDial";
import { Grano } from "@/components/character/Grano";
import { Ambience } from "@/components/illustrations/Ambience";
import { NetLines } from "@/components/illustrations/NetLines";
import styles from "./Hero.module.css";

const RAYS = Array.from({ length: 12 }, (_, i) => i);

/**
 * Portada a pantalla completa sobre la cuadrícula φ (38.2 % / 61.8 %):
 * la cabecera ocupa la franja superior, la línea base del titular cae en la horizontal del 61.8 %
 * y los ojos de Grano en la intersección (61.8 %, 38.2 %).
 */
export function Hero() {
  return (
    <section id="portada" data-section="portada" data-guide aria-labelledby="portada-t" className={styles.hero}>
      <Ambience id="hero" lamps={3} />
      <div className={styles.net} aria-hidden="true">
        <NetLines />
      </div>

      <div className={styles.top}>
        <p className={styles.mast}>Revista Áurea</p>
        <p className={styles.edition}>
          Nº 01 — <Edition /> — Pereira
        </p>
      </div>

      <div className={styles.copyTop}>
        <p className={styles.name}>{profile.name}</p>
        <h1 id="portada-t" className={styles.title} data-lines>
          Ingeniero <em>de</em> sistemas
        </h1>
      </div>

      <div className={styles.copyBottom}>
        <p className={styles.lede}>{profile.horizon}</p>
        <a className={`${styles.more} hand`} href="#proyectos">
          Ver proyectos ↓
        </a>
      </div>

      <div className={styles.anchor} aria-hidden="true">
        <svg className={styles.rays} viewBox="-100 -100 200 200" focusable="false">
          {RAYS.map((i) => (
            <polygon key={i} points="0,0 -9,-98 9,-98" transform={`rotate(${i * 30})`} />
          ))}
        </svg>
      </div>
      <div className={styles.grano}>
        <Grano />
      </div>

      <div className={styles.gauge}>
        <MoodGauge />
      </div>
    </section>
  );
}
