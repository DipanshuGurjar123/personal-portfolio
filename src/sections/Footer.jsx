import { social } from "../data/portfolio";
import {
  FiGithub,
  FiLinkedin,
  FiArrowUp,
} from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0b141c] text-text px-5 sm:px-8 lg:px-16 pt-12 pb-6">

      <div className="max-w-6xl mx-auto">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-10">

          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold text-accent mb-4">
              DG.
            </h2>

            <p className="text-text/60 leading-relaxed max-w-sm">
              I'm Dipanshu Gurjar, a MERN Stack Developer
              passionate about building modern and responsive
              web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-text/60">
              <li><a href="#home" className="hover:text-accent">Home</a></li>
              <li><a href="#about" className="hover:text-accent">About</a></li>
              <li><a href="#skills" className="hover:text-accent">Skills</a></li>
              <li><a href="#projects" className="hover:text-accent">Projects</a></li>
              <li><a href="#education" className="hover:text-accent">Education</a></li>
              <li><a href="#contact" className="hover:text-accent">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Connect With Me
            </h3>

            <p className="text-text/60 mb-5">
              Let's connect and build something amazing together.
            </p>

            <div className="flex gap-4">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-3 bg-primary rounded-lg text-xl hover:text-accent transition"
              >
                <FiGithub />
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-3 bg-primary rounded-lg text-xl hover:text-accent transition"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-sm text-text/50 text-center">
            © {currentYear} Dipanshu Gurjar. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-accent hover:text-white transition"
          >
            Back to Top <FiArrowUp />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
