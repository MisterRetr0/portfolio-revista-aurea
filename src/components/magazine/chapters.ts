export const chapters = [
  { id: "portada", folio: "01", label: "Portada" },
  { id: "camino", folio: "02", label: "Camino" },
  { id: "proyectos", folio: "03", label: "Proyectos" },
  { id: "capacidades", folio: "05", label: "Capacidades" },
  { id: "contacto", folio: "08", label: "Contacto" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];
