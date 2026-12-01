import styles from "./Iris.module.css";

/** Intro de iris: un agujero circular que se abre desde negro. Solo se ve si <html> tiene data-iris. */
export function Iris() {
  return (
    <div className={styles.iris} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <mask id="iris-mask">
            <rect width="100" height="100" fill="white" />
            <circle data-iris-hole cx="50" cy="50" r="1" fill="black" />
          </mask>
        </defs>
        <rect width="100" height="100" mask="url(#iris-mask)" className={styles.fill} />
      </svg>
    </div>
  );
}
