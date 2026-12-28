
import { FiMail, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-primary text-text px-5 sm:px-8 lg:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-accent tracking-[4px] text-sm font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Contact <span className="text-accent">Me</span>
          </h2>

          <p className="text-text/60 mt-5 max-w-xl mx-auto leading-7">
            Have a project in mind or want to discuss an opportunity?
            Feel free to get in touch.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-5">
              Let's Work <span className="text-accent">Together</span>
            </h3>

            <p className="text-text/60 leading-8 max-w-md mb-10">
              I'm always interested in learning, collaborating and
              exploring new opportunities in web development.
              Let's connect and create something meaningful.
            </p>

            {/* Email */}
            <a
              href="mailto:your-email@example.com"
              className="flex items-center gap-4 mb-7 group"
            >
              <div className="bg-accent/10 text-accent p-4 rounded-xl text-xl">
                <FiMail />
              </div>

              <div>
                <p className="text-sm text-text/50">Email</p>
                <p className="group-hover:text-accent transition-colors">
                  dipanshugurjar049@gmail.com
                </p>
              </div>
            </a>

            {/* Social Links */}
            <div className="flex items-center gap-5 mt-10">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="border border-white/10 p-4 rounded-xl text-xl hover:text-accent hover:border-accent transition-all"
              >
                <FiGithub />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="border border-white/10 p-4 rounded-xl text-xl hover:text-accent hover:border-accent transition-all"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Right Side - Form UI */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-card/40 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm mb-2">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Your Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-sm mb-2">Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                required
                className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="mt-5">
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-6 w-full flex items-center justify-center gap-2 bg-accent text-primary font-semibold py-3 rounded-lg hover:bg-secondary hover:text-text transition-all duration-300"
            >
              Send Message <FiSend />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
