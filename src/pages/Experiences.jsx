
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import { useI18n } from "../i18n";
import "./Experiences.css";

function Experiences() {
  const mainRef = useReveal();
  const { t, to } = useI18n();

  const experiences = [
    {
      date: "SEPT. 2026 — NOV. 2026",
      company: "SKALE Antony",
      role: t("Chargée de communication et événementiel", "Communications & Events Officer"),
      link: to("/experiences/skale"),
    },
    {
      date: "SEPT. 2024 — OCT. 2025",
      company: "Team Réussite",
      role: t("Responsable communication", "Head of Communications"),
      link: to("/experiences/team-reussite"),
    },
    {
      date: "SEPT. 2024 — OCT. 2025",
      company: "IME",
      role: t(
        "Chargée de missions communication, marketing et événementiel",
        "Communications, Marketing & Events Officer",
      ),
      link: to("/experiences/ime"),
    },
    {
      date: "SEPT. 2023 — SEPT. 2024",
      company: "Annonces-médicales.com",
      role: t(
        "Chargée de communication et développement e-business",
        "Communications & E-business Development Officer",
      ),
      link: to("/experiences/annonces-medicales"),
    },
    {
      date: t("AVR. — MAI 2023", "APR. — MAY 2023"),
      company: "Heracles Conseil",
      role: t("Apprentie community manager", "Community Manager Apprentice"),
    },
    {
      date: t("JUIL. — DÉC. 2021", "JUL. — DEC. 2021"),
      company: "La Black en Rose",
      role: t(
        "Assistante responsable community management et rédaction",
        "Assistant Community Management & Copywriting Manager",
      ),
      link: to("/experiences/la-black-en-rose"),
    },
  ];

  const formations = [
    {
      date: "2026",
      title: t("Développement web et web mobile", "Web and Mobile Web Development"),
      detail: t("Titre RNCP niveau 5", "French state-certified qualification (RNCP level 5)"),
    },
    {
      date: "2025",
      title: t("Master Communication digitale", "Master's in Digital Communication"),
      detail: t(
        "Spécialisation Stratégies digitales et innovations",
        "Specialisation in Digital Strategy and Innovation",
      ),
    },
    {
      date: "2023",
      title: t(
        "Licence Langues étrangères appliquées",
        "Bachelor's in Applied Foreign Languages",
      ),
      detail: t("Anglais / Espagnol", "English / Spanish"),
    },
  ];

  return (
    <div className="app-container">
      <Navbar />

      <main ref={mainRef}>
        <section className="experiences-intro">
          <div className="experiences-intro-container">
            <p className="experiences-label">
              {t("MON PARCOURS — 2021 / AUJOURD'HUI", "MY JOURNEY — 2021 / TODAY")}
            </p>

            <h1 className="experiences-title">
              {t("Un parcours qui ne tient pas", "A journey that doesn't fit")}{" "}
              <em>{t("en une ligne.", "on one line.")}</em>
            </h1>

            <p className="experiences-description">
              {t(
                "Des langues à la communication digitale, puis au développement web : un parcours construit au fil des rencontres et des projets. Chaque expérience y a ajouté une compétence, un regard, une façon de faire.",
                "From languages to digital communication, then on to web development: a journey shaped by the people I've met and the projects I've led. Each experience added a skill, a perspective, a way of doing things.",
              )}
            </p>

            <div className="experiences-scroll">
              <span className="scroll-dot"></span>
              {t("DÉFILER POUR DÉCOUVRIR", "SCROLL TO DISCOVER")}
              <span>↓</span>
            </div>
          </div>
        </section>

        <section className="career-section">
          <div className="career-container">
            <div className="career-heading reveal-item">
              <p className="career-label">
                {t("01 — EXPÉRIENCES PROFESSIONNELLES", "01 — PROFESSIONAL EXPERIENCE")}
              </p>
              <h2>
                {t("Mes", "My")} <em>{t("expériences", "experience")}</em>
              </h2>
            </div>

            <div className="career-timeline">
              {experiences.map((experience, index) => (
                <article
                  className="career-item reveal-item"
                  key={`${experience.company}-${index}`}
                >
                  <div className="career-date">{experience.date}</div>

                  <div className="career-marker">
                    <span></span>
                  </div>

                  <div className="career-content">
                    <p className="career-index">
                      {`${t("EXPÉRIENCE", "EXPERIENCE")} ${String(experiences.length - index).padStart(2, "0")}`}
                    </p>

                    <h3>{experience.company}</h3>
                    <p className="career-role">{experience.role}</p>

                    {experience.link && (
                      <Link
                        to={experience.link}
                        className="career-project-link"
                      >
                        {t("Voir mes réalisations", "See my work")} <span>↗</span>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section">
          <div className="education-container">
            <div className="career-heading reveal-item">
              <p className="career-label">{t("02 — FORMATION", "02 — EDUCATION")}</p>
              <h2>
                {t("Mes", "My")} <em>{t("diplômes", "degrees")}</em>
              </h2>
            </div>

            <div className="education-list">
              {formations.map((formation) => (
                <article
                  className="education-item reveal-item"
                  key={formation.date}
                >
                  <span className="education-date">{formation.date}</span>
                  <div>
                    <h3>{formation.title}</h3>
                    <p>{formation.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Experiences;
