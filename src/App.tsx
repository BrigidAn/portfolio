import "./App.css";
import ProjectCard from "./components/projectCard";
import { projects } from "./data/projects";

function App() {
  return (
    <main>
      <h1>Brigid A.</h1>
      <p>Junior Developer</p>

      <section>
        <h2>Projects</h2>
        <ul>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project}/>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
