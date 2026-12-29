
import React, { useState } from "react";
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
    <section
      id="contact"
      className="bg-primary text-text px-5 sm:px-8 lg:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-accent tracking-widest text-sm mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold">
            Contact Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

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
                  href="mailto:your-email@example.com"
                  className="hover:text-accent transition"
                >
                  your-email@example.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-8">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noreferrer"
                className="text-2xl hover:text-accent transition"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href="https://linkedin.com/in/your-username"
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
          <div className="bg-card/40 border border-white/10 rounded-2xl p-6 sm:p-8">

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="block mb-2 text-sm">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-sm">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block mb-2 text-sm">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 text-sm">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50"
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
      </div>
    </section>
  );
};

export default Contact;
