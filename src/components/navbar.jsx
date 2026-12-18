import { NavLink, Link, useLocation } from "react-router-dom";
import { useI18n, switchLangPath } from "../i18n";
import "./navbar.css";

function Navbar() {
  const location = useLocation();
  const { lang, t, to } = useI18n();

  const links = [
    { label: t("Expériences", "Experience"), href: to("/experiences") },
    { label: t("Projets", "Projects"), href: to("/projets") },
    { label: "Freelance", href: to("/freelance") },
  ];

  const activeIndex = links.findIndex(
    (link) =>
      location.pathname === link.href ||
      location.pathname.startsWith(`${link.href}/`)
  );

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <Link to={to("/")} className="navbar-logo">
          <span className="logo-name">AT.</span>
        </Link>

        <div className="navbar-center">
          <div className="navbar-links">
            <span
              className="nav-indicator"
              style={{
                transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
                opacity: activeIndex === -1 ? 0 : 1,
              }}
            />

            {links.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="navbar-right">
          <div className="navbar-lang" aria-label={t("Langue", "Language")}>
            {["fr", "en"].map((code) => (
              <Link
                key={code}
                to={switchLangPath(location.pathname, code)}
                className={`navbar-lang-option ${lang === code ? "active" : ""}`}
                aria-current={lang === code ? "true" : undefined}
                lang={code}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>

          <a href="#contact" className="navbar-contact">
            <span>{t("Contactez-moi !", "Get in touch!")} </span>
            <span>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
