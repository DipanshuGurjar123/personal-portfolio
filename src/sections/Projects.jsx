
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "MERN Social App",
    category: "Full Stack Development",
    description:
      "A social media application where users can create accounts, share posts, like posts and interact through comments.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "#",
    demo: "mini-social-post-application-six.vercel.app",
    number: "01",
  },
  {
    title: "E-commerce Website",
    category: "Frontend Development",
    description:
      "A responsive e-commerce website with product browsing and a modern shopping interface.",
    technologies: ["React", "Tailwind CSS", "Axios"],
    github: "#",
    demo: "e-commerce-first-frontend.vercel.app/",
    number: "02",
  },
  {
    title: "Food Delivery App",
    category: "Web Development",
    description:
      "A food delivery web application designed to provide users with a convenient food ordering experience.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "#",
    demo: "#",
    number: "03",
  },
  {
    title: "Life Journal",
    category: "JavaScript Project",
    description:
      "A personal journal application that allows users to write and save their memories using browser local storage.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    github: "#",
    demo: "life-journal-1.vercel.app",
    number: "04",
  },
  {
    title: "Student Management System",
    category: "JavaScript Project",
    description:
      "A web-based application designed to manage student-related information through a simple interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "#",
    demo: "#",
    number: "05",
  },
  {
    title: "Consultancy Website",
    category: "Frontend Development",
    description:
      "A responsive consultancy services website built with a clean layout and user-friendly interface.",
    technologies: ["React", "Tailwind CSS"],
    github: "#",
    demo: "#",
    number: "06",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-primary text-text px-5 sm:px-8 lg:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-accent tracking-[4px] text-sm font-semibold mb-3">
            MY RECENT WORK
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            My <span className="text-accent">Projects</span>
          </h2>

          <p className="text-text/60 mt-5 max-w-xl mx-auto leading-7">
            Here are some projects I have built while learning
            and exploring web development.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project) => (
            <div
              key={project.number}
              className="group bg-card/40 border border-white/10 rounded-2xl overflow-hidden hover:border-accent/60 hover:-translate-y-2 transition-all duration-300"
            >

              {/* Project Preview */}
              <div className="h-44 bg-[#192630] flex items-center justify-center relative overflow-hidden">
                <span className="text-7xl font-bold text-white/5 group-hover:text-accent/20 transition-colors duration-300">
                  {project.number}
                </span>

                <div className="absolute bottom-4 left-5">
                  <span className="text-accent text-xs tracking-widest uppercase">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6">

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <span className="text-accent/60 text-sm">
                    {project.number}
                  </span>
                </div>

                <p className="text-text/60 text-sm leading-7 min-h-[84px]">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-primary border border-white/10 text-text/70 px-3 py-2 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center gap-5 mt-7 pt-5 border-t border-white/10">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
                  >
                    <FiGithub className="text-lg" />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
                  >
                    <FiExternalLink className="text-lg" />
                    Live Demo
                  </a>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
