import type { CSSProperties } from "react";
import type { Project } from "../types/project";
import { Link } from "react-router";
import { useInView } from "../hooks/useInView";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function ProjectCard({ project, index }: ProjectCardProps) {
  const { ref, isVisible } = useInView<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={`${styles.card} reveal ${isVisible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
    >
      <Link to={`/projects/${project.slug}`} className={styles.link}>
        {project.image && (
          <img
            src={project.image}
            alt={project.imageAlt ?? ""}
            className={styles.image}
            loading="lazy"
            width={1600}
            height={1000}
          />
        )}
        <div className={styles.body}>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.summary}>{project.summary}</p>
          <div className={styles.tags}>
            {project.stack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
          {project.confidential && (
            <small className={styles.confidential}>
              Work project, code is private
            </small>
          )}
        </div>
      </Link>
    </li>
  );
}

export default ProjectCard;