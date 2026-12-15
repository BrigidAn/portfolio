import { useParams, Link } from "react-router";
import { projects } from "../data/projects";
import styles from "../components/ProjectCard.module.css";

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section>
        <h1>Project not found</h1>
        <Link to="/">Back to home</Link>
      </section>
    );
  }

  return (
    <article className={styles.article}>
      <Link to="/#projects">← Back to projects</Link>
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      <p>
        <strong>Role:</strong> {project.role}
      </p>
      <h2>Highlights</h2>
      <ul className={styles.tags}>
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <ul className={styles.tags}>
        {project.stack.map((tech) => (
          <li className={styles.tag} key={tech}>
            {tech}
          </li>
        ))}
      </ul>
      {project.links?.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          View code on GitHub
        </a>
      )}

      {project.confidential && (
        <small>
          Work project. The code is private, but I'm happy to walk through it in
          an interview.
        </small>
      )}
    </article>
  );
}

export default ProjectDetail;
