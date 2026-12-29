import { navLinks, social } from "../data/portfolio";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 w-full bg-primary/85 backdrop-blur text-text border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto sm:px-2 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-wider">
          DG<span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-6 lg:gap-8">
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
        <div className="hidden lg:flex gap-3">
          <a href={social.resume} target="_blank" rel="noreferrer" onClick={closeMenu} className="inline-block border border-accent text-accent px-5 py-2 rounded-md hover:bg-accent hover:text-primary transition">
              Resume
            </a>
          <a
            href="#contact"
            className="inline-block border border-accent text-accent px-5 py-2 rounded-md hover:bg-accent hover:text-primary transition-all duration-300"
          >
            Let's Connect
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-2xl text-accent p-2"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-primary border-t border-white/10 transition-all duration-300 ${isMenuOpen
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
          <li>
            <a href={social.resume} target="_blank" rel="noreferrer" onClick={closeMenu} className="inline-block border border-accent text-accent px-5 py-2 rounded-md hover:bg-accent hover:text-primary transition">
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
