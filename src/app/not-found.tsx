import Link from "next/link";
import { Grano } from "@/components/character/Grano";

export default function NotFound() {
  return (
    <section style={{ padding: "8rem 1.3125rem 5.5rem", display: "grid", gap: "1.3125rem", justifyItems: "start" }}>
      <p style={{ margin: 0 }}>Error 404, página no encontrada</p>
      <h1 style={{ fontSize: "var(--fs-head)" }}>No encontré esta página</h1>
      <Grano title="Grano encogiéndose de hombros" />
      <Link href="/">Volver a la portada</Link>
    </section>
  );
}
