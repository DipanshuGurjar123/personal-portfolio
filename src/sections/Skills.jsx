import {
  FiCode,
  FiServer,
  FiDatabase,
  FiTool,
} from "react-icons/fi";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiBootstrap,
  SiPostman,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <FiCode />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React.js", icon: <FaReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
    ],
  },
  {
    title: "Backend Development",
    icon: <FiServer />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
    ],
  },
  {
    title: "Database",
    icon: <FiDatabase />,
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: <FiTool />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-primary text-text px-5 sm:px-8 lg:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-accent tracking-[4px] text-sm font-semibold mb-3">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            My <span className="text-accent">Skills</span>
          </h2>

          <p className="text-text/60 mt-5 max-w-xl mx-auto leading-7">
            Technologies and tools I use to build responsive
            and user-friendly web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card/40 border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-accent/60 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-7">
                <div className="text-2xl text-accent bg-accent/10 p-3 rounded-xl">
                  {category.icon}
                </div>

                <h3 className="text-xl font-semibold">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 bg-primary border border-white/10 px-4 py-3 rounded-lg hover:border-accent hover:text-accent transition-all duration-300"
                  >
                    <span className="text-xl">
                      {skill.icon}
                    </span>

                    <span className="text-sm font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
