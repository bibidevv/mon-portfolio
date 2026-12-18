
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import { getProjectsBySection } from "../data/projects";
import { useI18n } from "../i18n";
import "./Experiences.css";
import "./Projets.css";

const stack = [
  "React",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MySQL",
  "MongoDB",
  "Docker",
  "Figma",
];

function Projets() {
  const mainRef = useReveal();
  const { lang, t, to } = useI18n();
  const webProjects = getProjectsBySection("projets", { lang });

  return (
    <div className="app-container">
      <Navbar />

      <main ref={mainRef}>
        {/* INTRODUCTION */}
        <section className="projets-intro">
          <div className="projets-intro-container">
            <p className="experiences-label">
              {t("PROJETS WEB — DU DESIGN AU CODE", "WEB PROJECTS — FROM DESIGN TO CODE")}
            </p>

            <h1 className="projets-title">
              {t("Côté code,", "Code side,")}
              <br />
              <em>{t("côté création.", "creative side.")}</em>
            </h1>

            <p className="experiences-description">
              {t(
                "Ma formation en développement web m'a donné les clés pour créer des sites comme ceux-ci de A à Z : identité visuelle, maquettes, base de données, front et back. Là où la com' rencontre le code.",
                "My web development training gave me the keys to build websites like these from start to finish: visual identity, mockups, database, front end and back end. Where communication meets code.",
              )}
            </p>

            <ul className="projets-stack" aria-label={t("Outils", "Tools")}>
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
                  to={to(`/projets/${project.slug}`)}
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
                      {project.personal
                        ? t("PROJET PERSO", "PERSONAL PROJECT")
                        : `${t("PROJET", "PROJECT")} ${String(index + 1).padStart(2, "0")}`}{" "}
                      · {project.period}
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
                      {t("Découvrir le projet", "Discover the project")} <span aria-hidden="true">↗</span>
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
                    {t(
                      "PROJET PERSO · APPLICATION COUPLE · EN CONCEPTION",
                      "PERSONAL PROJECT · COUPLES APP · IN DESIGN",
                    )}
                  </span>
                  <h3>
                    Duet <span className="upcoming-provisional">
                      {t("(nom provisoire)", "(working title)")}
                    </span>
                  </h3>
                  <p className="webproject-subtitle">
                    {t("Mieux se comprendre, à chaque phase.", "Understanding each other better, phase by phase.")}
                  </p>
                  <p className="webproject-text">
                    {t(
                      "Mon projet personnel : une application pour les couples qui s'appuie sur le cycle menstruel : elle aide le ou la partenaire à comprendre chaque phase, à anticiper les besoins et les changements d'humeur, et à savoir comment être présent·e au bon moment.",
                      "My personal project: an app for couples built around the menstrual cycle. It helps partners understand each phase, anticipate needs and mood changes, and know how to show up at the right moment.",
                    )}
                  </p>

                  <ul className="webproject-tools">
                    <li>{t("Application mobile", "Mobile app")}</li>
                    <li>UX/UI</li>
                    <li>{t("Développement", "Development")}</li>
                  </ul>

                  <span className="webproject-cta upcoming-badge">
                    ✦ {t("Projet perso · bientôt en développement", "Personal project · development coming soon")}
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
