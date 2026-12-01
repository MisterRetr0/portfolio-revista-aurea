import { profile } from "@/content/profile";
import { Spread } from "@/components/magazine/Spread";
import { Galerada } from "@/components/magazine/Galerada";
import { Ambience } from "@/components/illustrations/Ambience";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

export function Contact() {
  const linkedinPending = profile.linkedin.startsWith("[[");
  return (
    <Spread
      id="contacto"
      title="Contacto"
      className={styles.club}
      aside={
        <ul className={styles.links}>
          <li>
            <span className={styles.k}>Correo</span>
            <a className="hand" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <span className={styles.k}>GitHub</span>
            <a className="hand" href={profile.github} rel="noopener noreferrer" target="_blank">
              github.com/MisterRetr0
            </a>
          </li>
          <li>
            <span className={styles.k}>LinkedIn</span>
            {linkedinPending ? (
              <Galerada text={profile.linkedin} />
            ) : (
              <a className="hand" href={profile.linkedin}>
                LinkedIn
              </a>
            )}
          </li>
        </ul>
      }
    >
      <Ambience id="contact" lamps={2} smoke={false} />
      <p className={styles.intro}>Puedes escribirme por este formulario o directamente por correo.</p>
      <ContactForm email={profile.email} />
    </Spread>
  );
}
