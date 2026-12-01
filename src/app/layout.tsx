import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MoodProvider } from "@/components/mood/MoodProvider";
import { SiteNav } from "@/components/nav/SiteNav";
import { RevealController } from "@/components/magazine/RevealController";
import { TelemetryRoot } from "@/components/magazine/TelemetryRoot";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { CornerMeta } from "@/components/motion/CornerMeta";
import { GloveCursor } from "@/components/motion/GloveCursor";
import { GuidesGate } from "@/components/motion/GuidesGate";
import { Iris } from "@/components/motion/Iris";

/* Tres familias, cada una con su oficio (ver orchestrator/rules.json). */
const head = Anton({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-head" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-serif" });
const sans = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap", variable: "--font-sans" });

const siteUrl = process.env.SITE_URL || "https://camilojimenez.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Camilo Jiménez Loaiza, Revista Áurea",
  description:
    "Portafolio de Camilo Jiménez Loaiza, ingeniero de sistemas en Pereira. Proyectos de datos, software y automatización con agentes, y mi camino hacia las redes neuronales y la neurociencia.",
  openGraph: {
    title: "Camilo Jiménez Loaiza, Revista Áurea",
    description: "Ingeniero de sistemas en Pereira. Proyectos de datos, software y automatización con agentes.",
    type: "website",
    locale: "es_CO",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EADBB8" },
    { media: "(prefers-color-scheme: dark)", color: "#060A24" },
  ],
};

/* Aplica data-js y el mood guardado antes de pintar (evita parpadeo). */
const bootScript = `try{var d=document.documentElement;d.setAttribute('data-js','');var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!rm&&!sessionStorage.getItem('aurea:iris'))d.setAttribute('data-iris','');if(!rm&&matchMedia('(pointer: fine)').matches)d.setAttribute('data-glove','');var m=localStorage.getItem('aurea:mood');if(m==='amber-day'||m==='liminal-green'||m==='jazz-night'){d.setAttribute('data-mood',m)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-mood="amber-day"
      suppressHydrationWarning
      className={`${head.variable} ${serif.variable} ${sans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <MoodProvider>
          <div className="halftone" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
          <Iris />
          <SiteNav />
          <main id="contenido">{children}</main>
          <CornerMeta />
          <GloveCursor />
          <GuidesGate />
          <MotionRoot />
          <RevealController />
          <TelemetryRoot />
        </MoodProvider>
      </body>
    </html>
  );
}
