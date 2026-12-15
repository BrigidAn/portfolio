import { useState } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import ThemeToggle from "../components/ThemeToggle";
import { projects } from "../data/projects";

function Home() {
  const [theme, setTheme] = useState("light");

  return (
    <>
      <ThemeToggle
        theme={theme}
        toggleTheme={() =>
          setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light",
          )
        }
      />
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
      <Footer />
    </>
  );
}

export default Home;
