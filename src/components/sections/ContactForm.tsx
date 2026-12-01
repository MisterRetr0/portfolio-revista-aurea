"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "queued" | "error";

const TOPICS = [
  ["proyecto", "Proyecto"],
  ["coordinacion", "Coordinación"],
  ["automatizacion", "Automatización"],
  ["analitica", "Analítica"],
  ["colaboracion", "Colaboración"],
  ["otro", "Otro"],
] as const;

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState(`mailto:${email}`);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      topic: String(fd.get("topic") ?? "otro"),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };
    setStatus("sending");
    setError("");
    const subject = encodeURIComponent(`Contacto desde el portafolio: ${payload.topic}`);
    const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
    setMailto(`mailto:${email}?subject=${subject}&body=${body}`);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { delivered?: boolean; error?: string };
      if (res.status === 200 && data.delivered) {
        setStatus("sent");
        form.reset();
      } else if (res.status === 202) {
        setStatus("queued");
      } else {
        setStatus("error");
        setError(data.error ?? "Revisa los campos (el mensaje necesita al menos 21 caracteres).");
      }
    } catch {
      setStatus("error");
      setError("No se pudo enviar. Puedes escribir por correo.");
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} data-reveal>
      <label className={styles.field}>
        <span>Nombre</span>
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label className={styles.field}>
        <span>Correo</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className={styles.field}>
        <span>Tema</span>
        <select name="topic" defaultValue="proyecto">
          {TOPICS.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        <span>Mensaje (21 a 2584 caracteres)</span>
        <textarea name="message" required minLength={21} maxLength={2584} rows={6} />
      </label>
      <div className={styles.trap} aria-hidden="true">
        <label>
          No llenar
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className={styles.row}>
        <button type="submit" className={styles.send} disabled={status === "sending"}>
          {status === "sending" ? "Enviando…" : "Enviar mensaje"}
        </button>
        <a href={mailto} className="hand">
          o escribir por correo
        </a>
      </div>
      <p className={styles.msg} role="status" aria-live="polite">
        {status === "sent" && "Mensaje enviado. Gracias."}
        {status === "queued" && (
          <>
            El envío automático no está configurado todavía. <a className="hand" href={mailto}>Escríbeme por correo</a> con tu mensaje.
          </>
        )}
        {status === "error" && error}
      </p>
    </form>
  );
}
