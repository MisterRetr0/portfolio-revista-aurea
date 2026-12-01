import { Hero } from "@/components/sections/Hero";
import { PathToNeuro } from "@/components/sections/PathToNeuro";
import { Projects } from "@/components/sections/Projects";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Colophon } from "@/components/sections/Colophon";
import { Corridor } from "@/components/illustrations/Corridor";
import { Marquee } from "@/components/motion/Marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee text="Ingeniería de sistemas desde el Eje Cafetero" />
      <PathToNeuro />
      <Corridor />
      <Projects />
      <Marquee text="Datos, software y automatización con agentes" />
      <Capabilities />
      <Contact />
      <Colophon />
    </>
  );
}
