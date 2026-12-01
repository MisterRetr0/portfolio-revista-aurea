import { academicPractice, pathNodes } from "@/content/path";
import { profile } from "@/content/profile";
import { Spread } from "@/components/magazine/Spread";
import { NetLines } from "@/components/illustrations/NetLines";
import styles from "./PathToNeuro.module.css";

export function PathToNeuro() {
  return (
    <Spread
      id="camino"
      title={
        <>
          De dónde vengo <em>y hacia dónde voy</em>
        </>
      }
      aside={
        <div className={styles.aside}>
          <p className={styles.practice}>{academicPractice}</p>
          <p className={styles.practice}>Mi trabajo se reparte entre {profile.focus.join(", ").replace(/^./, (c) => c.toLowerCase())}.</p>
          <div className={styles.net} aria-hidden="true">
            <NetLines />
          </div>
        </div>
      }
    >
      <ol className={styles.timeline}>
        {pathNodes.map((n) => (
          <li key={n.id} className={styles.node}>
            <p className={styles.date}>{n.date}</p>
            <div>
              <h3 className={styles.heading}>{n.title}</h3>
              <p className={styles.text}>{n.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Spread>
  );
}
