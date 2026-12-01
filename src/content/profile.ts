export const profile = {
  name: "Camilo Jiménez Loaiza",
  location: "Pereira, Risaralda, Colombia (Eje Cafetero)",
  headline: "Ingeniero de Sistemas",
  tagline: "Proyectos, datos, software y automatización con agentes",
  horizon:
    "Estudio ingeniería de sistemas y telecomunicaciones en la Universidad Católica de Pereira. Mi interés está en las redes neuronales y la neurociencia.",
  education: [
    {
      title: "Ingeniería de Sistemas y Telecomunicaciones",
      place: "Universidad Católica de Pereira",
      years: "2022 — presente",
      note: "Cursé el décimo y último semestre.",
    },
    {
      title: "Bachiller Técnico en Diseño de Sitios Web",
      place: "Instituto Técnico Superior de Pereira",
      years: "2016 — 2021",
    },
  ],
  focus: [
    "Gestión y coordinación de proyectos",
    "Analítica de datos",
    "Desarrollo de software",
    "Automatización (orquestación de agentes con Claude, marcos de agentes, GitHub Actions, Apps Script)",
    "Investigación",
  ],
  email: "camilojimenezloaiza8@gmail.com",
  github: "https://github.com/MisterRetr0",
  linkedin: "[[POR CONFIRMAR: URL de LinkedIn]]",
  editorNote:
    "Actualizo esta revista desde src/content. Lo que aún no confirmo aparece marcado como por confirmar.",
} as const;

export const colophon = {
  stack: "Next.js 15, React 19, TypeScript, CSS Modules, zod",
  fonts: "Anton para los titulares, Instrument Serif para los acentos y Space Grotesk para el texto (Google Fonts)",
  privacy: {
    measured: [
      "Vistas de página y secciones vistas",
      "Mood activo y cambios de mood",
      "Proyecto abierto y tiempo de permanencia aproximado",
    ],
    notMeasured: [
      "Cookies: no se usa ninguna",
      "IP en claro: no se guarda (a lo sumo un hash con sal diaria)",
      "Datos personales, ubicación exacta o huella del navegador",
    ],
    dnt: "Si tu navegador envía Do Not Track, no se mide nada.",
  },
} as const;
