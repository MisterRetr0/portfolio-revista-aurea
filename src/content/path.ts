import type { PathNode } from "@/types";

export const pathNodes: PathNode[] = [
  { id: "bachiller", folio: 1, date: "2016 — 2021", title: "Bachiller Técnico en Diseño de Sitios Web", body: "Instituto Técnico Superior de Pereira. El primer contacto con el desarrollo web." },
  { id: "ucp", folio: 2, date: "2022 — presente", title: "Ingeniería de Sistemas y Telecomunicaciones", body: "Universidad Católica de Pereira. Cursó el décimo y último semestre." },
  { id: "semillero", folio: 3, date: "2022 — presente", title: "Semillero de Investigación Industria 4.0", body: "Rama de pensamiento computacional: proyectos de automatización e IoT; reconocido por contribuciones en iniciativas colaborativas." },
  { id: "delfin", folio: 5, date: "jun — ago 2024", title: "Programa Delfín · Manzanillo, México", body: "Verano de Investigación Científica y Tecnológica del Pacífico. Proyecto LogiBot." },
  { id: "ponencias", folio: 8, date: "ponente", title: "Ponencias", body: "Ponente en el XIV Encuentro Regional de Semilleros de Investigación (Universidad del Quindío) y en el Congreso Internacional Virtual del XXIX Verano de la Investigación Científica." },
  { id: "cacc", folio: 13, date: "feb — jul 2026", title: "Coordinador Tecnológico · CACC Miami", body: "Cámara de Comercio Colombo-Americana de Miami. Plataforma de afiliados (CRM, finanzas, eventos), web, Google Suite y Zoom; planeación de automatización de procesos y un VPS como orquestador de datos y automatizaciones (n8n, APIs de Google)." },
  { id: "chapole", folio: 21, date: "en desarrollo", title: "Chapole · Cafetección", body: "Diagnóstico de cafetales por foto: visión artificial para el campo." },
  { id: "horizonte", folio: 34, date: "en el horizonte", title: "Redes neuronales y neurociencia", body: "Hacia dónde voy: de la ingeniería de sistemas hacia las redes neuronales y la neurociencia. Es lo que estudio, no una credencial.", horizon: true },
];

export const academicPractice =
  "Proyectos académicos con IA (Cafetección, con CNN en TensorFlow y OpenCV; app móvil de captura segura de datos ambientales con cifrado híbrido AES–RSA, React Native y Flask) y práctica de analítica y ML en notebooks.";
