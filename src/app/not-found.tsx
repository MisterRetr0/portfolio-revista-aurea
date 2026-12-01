import Link from "next/link";
import { Grano } from "@/components/character/Grano";

export default function NotFound() {
  return (
    <section style={{ padding: "5.5rem 1.3125rem", display: "grid", gap: "1.3125rem", justifyItems: "start" }}>
      <p style={{ fontFamily: "var(--f-mono)", margin: 0 }}>Error 404 · página no encontrada</p>
      <h1 style={{ fontSize: "var(--t-3)" }}>Esta página se perdió en la galerada</h1>
      <Grano title="Grano encogiéndose de hombros" />
      <Link href="/">Volver a la portada</Link>
    </section>
  );
}
