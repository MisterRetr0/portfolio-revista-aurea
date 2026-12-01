import { profile } from "@/content/profile";
import { Spread } from "@/components/magazine/Spread";
import { Galerada } from "@/components/magazine/Galerada";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

export function Contact() {
  const linkedinPending = profile.linkedin.startsWith("[[");
  return (
    <Spread
      id="contacto"
      folio="08"
      kicker="Contacto"
      title="Hablemos de un proyecto"
      below
      aside={
        <ul className={styles.links} data-reveal>
          <li>
            <span className={styles.k}>Correo</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <span className={styles.k}>GitHub</span>
            <a href={profile.github} rel="noopener noreferrer" target="_blank">
              github.com/MisterRetr0
            </a>
          </li>
          <li>
            <span className={styles.k}>LinkedIn</span>
            {linkedinPending ? <Galerada text={profile.linkedin} /> : <a href={profile.linkedin}>LinkedIn</a>}
          </li>
        </ul>
      }
    >
      <ContactForm email={profile.email} />
    </Spread>
  );
}
