import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";

const links = [
  ["Home", "#home"],
  ["Summary", "#summary"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label={"<rn/> RISQI NOVRIANDI home"} onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            &lt;rn<span>/&gt;</span>
          </span>
          <span className="brand-name">
            RISQI<span> NOVRIANDI</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div
          className={`nav-links${menuOpen ? " open" : ""}`}
          id="primary-navigation"
        >
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="nav-cta"
            href={profile.cv}
            download
            onClick={closeMenu}
          >
            Download CV
          </a>
        </div>
      </nav>
    </header>
  );
}
