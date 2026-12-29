import { skillCategories } from "../data/portfolio";
import Section from "../components/Section";

const Skills = () => (
  <Section id="skills" label="What I work with" title="My Skills" intro="Technologies and tools I use to build responsive and user-friendly web applications.">
    <div className="divide-y divide-white/10">
      {skillCategories.map((category) => (
        <div key={category.title} className="grid gap-4 sm:grid-cols-[220px_1fr] py-6 first:pt-0">
          <h3 className="flex items-center gap-3 font-semibold self-start py-2">
            <span className="text-accent">{category.icon}</span>
            {category.title}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <li key={skill.name} className="card flex items-center gap-2 rounded-lg px-4 py-2 text-sm">
                <span className="text-accent text-lg">{skill.icon}</span>
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
