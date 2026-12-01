export const profile = {
  name: "Camilo Jiménez Loaiza",
  location: "Pereira, Risaralda, Colombia (Eje Cafetero)",
  headline: "Ingeniero de Sistemas",
  tagline: "Proyectos · Datos · Software · Automatización con agentes",
  horizon:
    "Estudio ingeniería de sistemas y telecomunicaciones con la mirada puesta en las redes neuronales y la neurociencia: eso es lo que estudio y hacia dónde voy.",
  education: [
    {
      title: "Ingeniería de Sistemas y Telecomunicaciones",
      place: "Universidad Católica de Pereira",
      years: "2022 — presente",
      note: "Cursó el décimo y último semestre.",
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
    "Esta revista se actualiza desde src/content. Lo que aún no está confirmado aparece en galerada.",
} as const;

export const colophon = {
  stack: "Next.js 15, React 19, TypeScript, CSS Modules, zod",
  fonts: "Space Grotesk, Inter, JetBrains Mono y Special Elite (Google Fonts)",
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
