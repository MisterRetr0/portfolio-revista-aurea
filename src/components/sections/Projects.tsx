import { projects } from "@/content/projects";
import { Spread } from "@/components/magazine/Spread";
import { ProjectsBoard } from "./ProjectsBoard";

export function Projects() {
  return (
    <Spread
      id="proyectos"
      title={
        <>
          Proyectos <em>en los que trabajé</em>
        </>
      }
    >
      <ProjectsBoard projects={projects} />
    </Spread>
  );
}
