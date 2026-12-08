import type { Project } from "../types/project";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li>
      <h3>{project.title}</h3>
      <p>{project.stack.join(", ")}</p>
      <p>{project.summary}</p>
      <p>{project.confidential && (<small>Work project, code is private</small>)}</p>
    </li>
  );
}

export default ProjectCard;
