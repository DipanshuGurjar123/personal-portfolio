import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
    { name: "Education", href: "#education" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="w-full bg-primary text-text border-b border-white/10 relative z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-wider">
          DG<span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-accent transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-block border border-accent text-accent px-5 py-2 rounded-full hover:bg-accent hover:text-primary transition-all duration-300"
          >
            Let's Connect
          </a>
        </div>

        <a
          href="/Dipanshu_Gurjar_ATS_Resume.docx"
          target="_blank"
          rel="noreferrer"
          className="border border-accent text-accent px-5 py-2 rounded-lg hover:bg-accent hover:text-white transition"
        >
          Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-2xl text-accent p-2"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-primary border-t border-white/10 transition-all duration-300 ${isMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
          }`}
      >
        <ul className="flex flex-col items-center gap-5 py-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="hover:text-accent transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}

          <li>
            <a
              href="#contact"
              onClick={closeMenu}
              className="inline-block bg-accent text-primary px-6 py-2 rounded-full font-medium hover:bg-secondary hover:text-text transition-all duration-300"
            >
              Let's Connect
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
