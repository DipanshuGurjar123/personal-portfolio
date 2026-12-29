import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/portfolio";
import Section from "../components/Section";

const Projects = () => (
  <Section id="projects" label="My recent work" title="My Projects" intro="Here are some projects I have built while learning and exploring web development.">
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => (
        <article key={project.title} className="card flex flex-col rounded-xl p-6 transition-colors hover:border-accent/60">
          <p className="text-accent text-sm mb-2">{project.category}</p>
          <h3 className="text-xl font-bold mb-3">{project.title}</h3>
          <p className="flex-1 text-sm leading-7 text-text/65">{project.description}</p>
          <p className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded bg-white/5 px-2.5 py-1 text-xs text-text/75">{tech}</span>
            ))}
          </p>
          <div className="mt-6 flex gap-6 border-t border-white/10 pt-4 text-sm font-medium">
            <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-1 hover:text-accent">
              <FiGithub /> GitHub
            </a>
            <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-1 hover:text-accent">
              <FiExternalLink /> Live Demo
            </a>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Projects;
