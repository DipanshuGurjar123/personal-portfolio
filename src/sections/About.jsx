import { details } from "../data/portfolio";
import Section from "../components/Section";

const About = () => (
  <Section id="about" label="Get to know me" title="About Me">
    <div className="max-w-2xl">
      <h3 className="text-2xl sm:text-3xl font-semibold mb-6">
              A passionate developer who loves building things for the web.
            </h3>

            <p className="text-text/65 leading-8 mb-5">
              I am a Computer Science Engineering student passionate
              about web development. I enjoy building interactive
              and responsive applications using modern technologies.
            </p>

            <p className="text-text/65 leading-8 mb-5">
              I am currently learning and working with the MERN stack,
              improving my frontend and backend development skills
              through practical projects.
            </p>

            <p className="text-text/65 leading-8">
              My goal is to become a skilled full-stack developer
              and create useful digital experiences through code.
            </p>

            {/* College Info */}
            <div className="mt-8 border-l-2 border-accent pl-5">
              <p className="text-accent font-semibold">
                B.Tech - Computer Science Engineering
              </p>

              <p className="text-text/65 mt-2">
                Swami Vivekanand College of Engineering
              </p>

              <p className="text-text/50 text-sm mt-1">
                Expected Graduation: 2028
              </p>
            </div>
    </div>
    <dl className="mt-12 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
      {details.map((item) => (
        <div key={item.title} className="flex gap-4 bg-primary p-5">
          <span className="text-accent text-xl mt-1">{item.icon}</span>
          <div>
            <dt className="text-sm text-text/55">{item.title}</dt>
            <dd className="font-semibold">{item.description}</dd>
          </div>
        </div>
      ))}
    </dl>
  </Section>
);

export default About;
