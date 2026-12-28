import { FiBookOpen, FiCode, FiTarget, FiUser } from "react-icons/fi";

const About = () => {
  const details = [
    {
      icon: <FiBookOpen />,
      title: "Education",
      description: "B.Tech in Computer Science",
    },
    {
      icon: <FiCode />,
      title: "Focus",
      description: "MERN Stack Development",
    },
    {
      icon: <FiTarget />,
      title: "Goal",
      description: "Become a Skilled Developer",
    },
    {
      icon: <FiUser />,
      title: "Currently",
      description: "3rd Year Student",
    },
  ];

  return (
    <section
      id="about"
      className="bg-primary text-text px-5 sm:px-8 lg:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-accent tracking-[4px] text-sm font-semibold mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            About <span className="text-accent">Me</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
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

          {/* Right Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {details.map((item, index) => (
              <div
                key={index}
                className="bg-card/50 border border-white/10 rounded-xl p-6 hover:border-accent/60 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-3xl text-accent mb-5">
                  {item.icon}
                </div>

                <h4 className="text-lg font-semibold mb-2">
                  {item.title}
                </h4>

                <p className="text-sm text-text/60 leading-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
