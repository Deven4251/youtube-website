import { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Learn Python", href: "#learning" },
    { name: "Tutorials", href: "#tutorials" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="og-header">
      <nav className="og-navbar">
        {/* Brand */}
        <a href="#home" className="og-brand" onClick={closeMenu}>
          <span className="og-logo">OG</span>

          <span className="og-brand-text">
            <span className="og-brand-name">
              THE <strong>OG DEV</strong>
            </span>
            <span className="og-brand-tagline">LEARN. CODE. BUILD.</span>
          </span>
        </a>

        {/* Navigation Links */}
        <ul className={`og-nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} onClick={closeMenu}>
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="og-nav-actions">
          <a href="#youtube" className="og-youtube-btn" onClick={closeMenu}>
            <span className="og-play-icon">▶</span>
            <span>Watch YouTube</span>
          </a>

          <button
            className={`og-menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="og-navigation"
            type="button"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
