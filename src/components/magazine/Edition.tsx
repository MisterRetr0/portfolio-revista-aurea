"use client";

import { useEffect, useState } from "react";

/** Mes y año de la edición, calculados en el cliente (la página se sirve estática). */
export function Edition() {
  const [label, setLabel] = useState("en curso");
  useEffect(() => {
    const d = new Date();
    const month = new Intl.DateTimeFormat("es-CO", { month: "long" }).format(d);
    setLabel(`${month} ${d.getFullYear()}`);
  }, []);
  return <span suppressHydrationWarning>{label}</span>;
}
