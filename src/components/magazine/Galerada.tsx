import styles from "./Galerada.module.css";

const MARKER = /\[\[POR CONFIRMAR(?::\s*([^\]]*))?\]\]/g;

/** Muestra los marcadores [[POR CONFIRMAR: …]] con estilo de galerada. */
export function Galerada({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(MARKER)) {
    const idx = m.index ?? 0;
    if (idx > last) parts.push(text.slice(last, idx));
    parts.push(
      <span key={key++} className={styles.galerada} title="Dato por confirmar">
        <span className={styles.tag}>por confirmar</span> {m[1] ?? ""}
      </span>,
    );
    last = idx + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function hasPending(text: string): boolean {
  return /\[\[POR CONFIRMAR/.test(text);
}
