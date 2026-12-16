import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";

function Home() {
  return (
    <>
      <Hero />

      <section id="projects">
        <h2>Projects</h2>
        <ul className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </ul>
      </section>
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </>
  );
}

export default Home;
