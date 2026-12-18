
import { NavLink, Link, useLocation } from "react-router-dom";
import "./navbar.css";

const links = [
  { label: "Expériences", href: "/experiences" },
  { label: "Projets", href: "/projets" },
  { label: "Freelance", href: "/freelance" },
];

function Navbar() {
  const location = useLocation();

  const activeIndex = links.findIndex(
    (link) =>
      location.pathname === link.href ||
      location.pathname.startsWith(`${link.href}/`)
  );

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <Link to="/" className="navbar-logo">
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

        <a href="#contact" className="navbar-contact">
          <span>Contactez-moi ! </span>
          <span>↗</span>
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
