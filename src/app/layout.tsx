import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk, Special_Elite } from "next/font/google";
import "./globals.css";
import { MoodProvider } from "@/components/mood/MoodProvider";
import { Masthead } from "@/components/magazine/Masthead";
import { ChapterNav } from "@/components/magazine/ChapterNav";
import { RevealController } from "@/components/magazine/RevealController";
import { TelemetryRoot } from "@/components/magazine/TelemetryRoot";

const display = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-display" });
const text = Inter({ subsets: ["latin"], display: "swap", variable: "--font-text" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });
const accent = Special_Elite({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-accent" });

const siteUrl = process.env.SITE_URL || "https://camilojimenez.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Camilo Jiménez Loaiza · Revista Áurea",
  description:
    "Portafolio editorial de Camilo Jiménez Loaiza: ingeniero de sistemas, proyectos, datos, software y automatización con agentes. Hacia las redes neuronales y la neurociencia.",
  openGraph: {
    title: "Camilo Jiménez Loaiza · Revista Áurea",
    description: "Ingeniero de Sistemas · Proyectos · Datos · Software · Automatización con agentes",
    type: "website",
    locale: "es_CO",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6EBD9" },
    { media: "(prefers-color-scheme: dark)", color: "#120C14" },
  ],
};

/* Aplica data-js y el mood guardado antes de pintar (evita parpadeo). */
const bootScript = `try{var d=document.documentElement;d.setAttribute('data-js','');var m=localStorage.getItem('aurea:mood');if(m==='amber-day'||m==='liminal-green'||m==='jazz-night'){d.setAttribute('data-mood',m)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-mood="amber-day"
      suppressHydrationWarning
      className={`${display.variable} ${text.variable} ${mono.variable} ${accent.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <MoodProvider>
          <Masthead />
          <ChapterNav />
          <main id="contenido">{children}</main>
          <RevealController />
          <TelemetryRoot />
        </MoodProvider>
      </body>
    </html>
  );
}
