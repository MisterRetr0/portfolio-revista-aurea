import type { Capability } from "@/types";

export const coreCapabilities: Capability[] = [
  { name: "React" },
  { name: "Node.js" },
  { name: "SQL" },
  { name: "GitHub" },
  { name: "GitHub Actions" },
  { name: "Apps Script" },
  { name: "Linux" },
  { name: "LLMs" },
  { name: "Marcos de agentes" },
  { name: "Claude (desarrollo y orquestación UI/UX)" },
  { name: "LangGraph", learning: true },
  { name: "Python" },
  { name: "FastAPI" },
  { name: "Docker" },
];

export const languages = [
  { name: "Español", level: "Nativo", segments: 6, filled: 6 },
  { name: "Inglés", level: "B2", segments: 6, filled: 4 },
  { name: "Francés", level: "A2", segments: 6, filled: 2 },
] as const;

export const onDemand = {
  soft: {
    title: "Habilidades blandas",
    items: [
      "Pensamiento crítico y resolución creativa",
      "Trabajo en equipo interdisciplinario",
      "Adaptabilidad y aprendizaje continuo",
    ],
    discreet: ["Liderazgo y negociación", "Buen manejo de organización"],
  },
  tools: {
    title: "Lenguajes y herramientas puntuales",
    items: [
      "C", "C++", "Java", "PHP", "JavaScript", "HTML/CSS", "Bootstrap", "Firebase", "MongoDB",
      "TensorFlow", "OpenCV", "Arduino IDE", "ESP32", "EasyEDA", "Figma", "Notion", "n8n", "Obsidian",
    ],
  },
} as const;
