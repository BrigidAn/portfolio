import type { Project } from "../types/project";
import { Link } from "react-router";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li>
      <Link to={`/projects/${project.slug}`} className={styles.card}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <div className={styles.tags}>
          {project.stack.map((tech) => (
            <span key={tech} className={styles.tag}>
              {tech}
            </span>
          ))}
        </div>
        {project.confidential && (
          <small className={styles.confidential}>
            Work project, code is private
          </small>
        )}
      </Link>
    </li>
  );
}

export default ProjectCard;
