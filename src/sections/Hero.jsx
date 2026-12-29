import { social } from "../data/portfolio";
import {
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiCode,
} from "react-icons/fi";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero-bg min-h-[calc(100svh-72px)] text-text flex items-center px-5 sm:px-8 lg:px-16 py-16"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-14 items-center">

        {/* Left Content */}
        <div className="min-w-0 text-center lg:text-left">
          <p className="text-accent text-lg font-medium mb-3">
            Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Dipanshu
            <span className="text-accent"> Gurjar</span>
          </h1>

          <h2 className="text-xl sm:text-2xl mt-5 font-medium">
            MERN Stack Developer
          </h2>

          <p className="text-text/65 mt-5 leading-7 max-w-lg mx-auto lg:mx-0">
            I build responsive and user-friendly web applications
            using modern web technologies. Passionate about
            learning, creating and solving problems through code.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-start gap-3 mt-8">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 bg-accent text-primary px-6 py-3 rounded-md font-semibold hover:bg-secondary hover:text-text transition-all duration-300"
            >
              View My Work <FiArrowUpRight />
            </a>

            <a
              href="#contact"
              className="flex items-center justify-center gap-2 border border-accent text-accent px-6 py-3 rounded-md hover:bg-accent hover:text-primary transition-all duration-300"
            >
              Let's Connect <FiArrowUpRight />
            </a>

            <a
              href={social.resume}
              download="Dipanshu_Gurjar_Resume.docx"
              className="text-center border border-accent text-accent px-6 py-3 rounded-md hover:bg-accent hover:text-white transition"
            >
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-5 mt-9">
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-2xl hover:text-accent transition-colors"
            >
              <FiGithub />
            </a>

            <a
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-2xl hover:text-accent transition-colors"
            >
              <FiLinkedin />
            </a>
          </div>
        </div>

        {/* Right Developer Visual */}
        <div className="min-w-0 flex justify-center lg:justify-end">
          <div className="w-full max-w-md">

            {/* Code Card */}
            <div className="bg-[#192630] border border-white/10 rounded-xl overflow-hidden shadow-2xl">

              {/* Card Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#CE8054]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#B35340]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#6F3637]"></span>
                </div>

                <span className="text-xs text-text/50">
                  developer.js
                </span>

                <FiCode className="text-accent" />
              </div>

              {/* Code Content */}
              <div className="p-5 sm:p-8 font-mono text-sm sm:text-base leading-8 overflow-x-auto">
                <p className="text-text/40">// About Me</p>

                <p>
                  <span className="text-[#CE8054]">const</span>{" "}
                  <span className="text-[#E9B872]">developer</span> = {"{"}
                </p>

                <div className="pl-5">
                  <p>
                    <span className="text-[#CE8054]">name</span>:{" "}
                    <span className="text-green-400">
                      "Dipanshu Gurjar"
                    </span>,
                  </p>

                  <p>
                    <span className="text-[#CE8054]">role</span>:{" "}
                    <span className="text-green-400">
                      "MERN Developer"
                    </span>,
                  </p>

                  <p>
                    <span className="text-[#CE8054]">skills</span>: [
                  </p>

                  <div className="pl-5 text-green-400">
                    <p>"React.js",</p>
                    <p>"Node.js",</p>
                    <p>"Express.js",</p>
                    <p>"MongoDB"</p>
                  </div>

                  <p>],</p>

                  <p>
                    <span className="text-[#CE8054]">passion</span>:{" "}
                    <span className="text-green-400">
                      "Building Web Apps"
                    </span>
                  </p>
                </div>

                <p>{"};"}</p>

                <p className="text-text/40 mt-5">
                  // Always learning something new.
                </p>

                <p className="text-accent mt-2">
                  <span>▌</span>
                </p>
              </div>
            </div>

            {/* Bottom Badge */}
            <div className="flex justify-center mt-5">
              <div className="text-center px-5 py-1 text-sm text-text/80">
                <span className="text-accent mr-2">●</span>
                Turning ideas into reality
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
