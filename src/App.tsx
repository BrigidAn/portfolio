import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import { projects } from "./data/projects";

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Hero />

        <section id="projects">
          <h2>Projects</h2>
          <ul className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        </section>
            <About />
            <Contact />
      </main>
    </>
  );
}

export default App;