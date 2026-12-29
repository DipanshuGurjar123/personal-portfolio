import Section from "../components/Section";
import { social } from "../data/portfolio";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiSend, FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // Input handle karna
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // EmailJS se message send karna
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus(
        error?.text || "Failed to send message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact" label="Get in touch" title="Contact Me">
        <div className="grid gap-10 xl:grid-cols-2">

          {/* Left Side */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-5">
              Let's Work Together
            </h3>

            <p className="text-text/70 leading-relaxed mb-8">
              Have a project in mind or want to discuss an
              opportunity? Feel free to contact me. I'm always
              open to discussing new projects and opportunities.
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="bg-accent/10 p-3 rounded-lg">
                <FiMail className="text-accent text-xl" />
              </div>

              <div>
                <p className="text-sm text-text/50">Email</p>
                <a
                  href={`mailto:${social.email}`}
                  className="break-all hover:text-accent transition"
                >
                  {social.email}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-8">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                className="text-2xl hover:text-accent transition"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-2xl hover:text-accent transition"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="card rounded-2xl p-6 sm:p-8">

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label htmlFor="name" className="block mb-2 text-sm">
                  Your Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="field"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block mb-2 text-sm">
                  Your Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="field"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block mb-2 text-sm">
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="field"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block mb-2 text-sm">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="field resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent text-primary font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
                {!loading && <FiSend />}
              </button>

              {/* Status Message */}
              {status && (
                <p
                  role="status"
                  className={`text-sm text-center ${status.includes("successfully")
                      ? "text-green-400"
                      : "text-red-400"
                    }`}
                >
                  {status}
                </p>
              )}

            </form>
          </div>

        </div>
    </Section>
  );
};

export default Contact;
