import { Hero } from "@/components/sections/Hero";
import { PathToNeuro } from "@/components/sections/PathToNeuro";
import { Projects } from "@/components/sections/Projects";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Colophon } from "@/components/sections/Colophon";

export default function Home() {
  return (
    <>
      <Hero />
      <PathToNeuro />
      <Projects />
      <Capabilities />
      <Contact />
      <Colophon />
    </>
  );
}
