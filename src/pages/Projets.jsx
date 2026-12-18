
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import CustomCursor from "../components/customCursor";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import { getProjectsBySection } from "../data/projects";
import "./Experiences.css";
import "./Projets.css";

const stack = ["React", "JavaScript", "Tailwind CSS", "SQL", "Figma", "Responsive design"];

function Projets() {
  const mainRef = useReveal();
  const webProjects = getProjectsBySection("projets");

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <main ref={mainRef}>
        {/* INTRODUCTION */}
        <section className="projets-intro">
          <div className="projets-intro-container">
            <p className="experiences-label">PROJETS WEB — FORMATION 2026</p>

            <h1 className="projets-title">
              Côté code,
              <br />
              <em>côté création.</em>
            </h1>

            <p className="experiences-description">
              Pendant ma formation en développement web, j'ai mené des projets
              de bout en bout : identité visuelle, maquettes, base de données
              et site en ligne. Là où la com' rencontre le code.
            </p>

            <ul className="projets-stack" aria-label="Outils">
              {stack.map((tool, index) => (
                <li key={tool} style={{ "--i": index }}>{tool}</li>
              ))}
            </ul>
          </div>

          <span className="projets-code" aria-hidden="true">&lt;/&gt;</span>
        </section>

        {/* LISTE DES PROJETS */}
        <section className="webprojects-section">
          <div className="webprojects-container">
            <div className="webprojects-list">
              {webProjects.map((project, index) => (
                <Link
                  to={`/projets/${project.slug}`}
                  className={`webproject webproject-${project.color} reveal-item`}
                  key={project.slug}
                >
                  <div className="webproject-cover">
                    {project.images?.[0] && (
                      <img src={project.images[0].src} alt="" loading="lazy" />
                    )}
                  </div>

                  <div className="webproject-body">
                    <span className="webproject-number">
                      PROJET {String(index + 1).padStart(2, "0")} · {project.period}
                    </span>
                    <h3>{project.name}</h3>
                    <p className="webproject-subtitle">{project.subtitle}</p>
                    <p className="webproject-text">{project.intro}</p>

                    {project.tools && (
                      <ul className="webproject-tools">
                        {project.tools.map((tool) => (
                          <li key={tool}>{tool}</li>
                        ))}
                      </ul>
                    )}

                    <span className="webproject-cta">
                      Découvrir le projet <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </Link>
              ))}

              {/* PROJET À VENIR */}
              <article className="webproject webproject-upcoming reveal-item">
                <div className="webproject-cover upcoming-cover" aria-hidden="true">
                  <div className="upcoming-phone">
                    <span className="upcoming-ring"></span>
                    <span className="upcoming-dot upcoming-dot-1"></span>
                    <span className="upcoming-dot upcoming-dot-2"></span>
                    <span className="upcoming-dot upcoming-dot-3"></span>
                    <span className="upcoming-dot upcoming-dot-4"></span>
                    <span className="upcoming-heart">♥</span>
                  </div>
                </div>

                <div className="webproject-body">
                  <span className="webproject-number">
                    PROJET {String(webProjects.length + 1).padStart(2, "0")} · APPLICATION COUPLE · EN CONCEPTION
                  </span>
                  <h3>
                    Duet <span className="upcoming-provisional">(nom provisoire)</span>
                  </h3>
                  <p className="webproject-subtitle">Mieux se comprendre, à chaque phase.</p>
                  <p className="webproject-text">
                    Une application pour les couples qui s'appuie sur le cycle
                    menstruel : elle aide le ou la partenaire à comprendre chaque
                    phase, à anticiper les besoins et les changements d'humeur,
                    et à savoir comment être présent·e au bon moment.
                  </p>

                  <ul className="webproject-tools">
                    <li>Application mobile</li>
                    <li>UX/UI</li>
                    <li>Développement</li>
                  </ul>

                  <span className="webproject-cta upcoming-badge">
                    ✦ Bientôt en développement
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Projets;
