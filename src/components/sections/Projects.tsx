import { projects } from "@/content/projects";
import { Spread } from "@/components/magazine/Spread";
import { ProjectsBoard } from "./ProjectsBoard";

export function Projects() {
  return (
    <Spread id="proyectos" folio="03" kicker="Casos de estudio" title="Cuatro proyectos, contados con método" below>
      <ProjectsBoard projects={projects} />
    </Spread>
  );
}
