
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import CustomCursor from "../components/customCursor";
import Footer from "../components/Footer";
import "./Experiences.css";

function Experiences() {
  const mainRef = useRef(null);

  useEffect(() => {
    const elements = mainRef.current?.querySelectorAll(".reveal-item");

    if (!elements || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => {
      element.classList.add("reveal-ready");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      date: "SEPT. 2026 — AUJOURD'HUI",
      company: "SKALE Antony & Orléans",
      role: "Chargée de communication et événementiel",
      link: "/experiences/skale",
    },
    {
      date: "2026",
      company: "Étude de cas 01",
      role: "Projet de développement web",
      link: "/experiences/projet-web-01",
      isProject: true,
    },
    {
      date: "2026",
      company: "Étude de cas 02",
      role: "Projet de développement web",
      link: "/experiences/projet-web-02",
      isProject: true,
    },
    {
      date: "SEPT. 2024 — OCT. 2025",
      company: "Team Réussite",
      role: "Responsable communication",
      link: "/experiences/team-reussite",
    },
    {
      date: "SEPT. 2024 — OCT. 2025",
      company: "IME",
      role: "Chargée de missions communication, marketing et événementiel",
      link: "/experiences/ime",
    },
    {
      date: "SEPT. 2023 — SEPT. 2024",
      company: "Annonces-médicales.com",
      role: "Chargée de communication et développement e-business",
      link: "/experiences/annonces-medicales",
    },
    {
      date: "AVR. — MAI 2023",
      company: "Heracles Conseil",
      role: "Apprentie community manager",
    },
    {
      date: "JUIL. — DÉC. 2021",
      company: "La Black en Rose",
      role: "Assistante responsable community management et rédaction",
    },
  ];

  const formations = [
    {
      date: "2026",
      title: "Développement web et web mobile",
      detail: "Titre RNCP niveau 5",
    },
    {
      date: "2025",
      title: "Master Communication digitale",
      detail: "Spécialisation Stratégies digitales et innovations",
    },
    {
      date: "2023",
      title: "Licence Langues étrangères appliquées",
      detail: "Anglais / Espagnol",
    },
  ];

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <main ref={mainRef}>
        <section className="experiences-intro">
          <div className="experiences-intro-container">
            <p className="experiences-label">
              MON PARCOURS — 2021 / AUJOURD'HUI
            </p>

            <h1 className="experiences-title">
              Un parcours qui ne tient pas en une ligne.
            </h1>

            <p className="experiences-description">
              Des langues à la communication digitale, jusqu'au développement web,
              mon parcours s'est construit au fil des découvertes, des rencontres et des projets.
              Chaque expérience m'a permis d'apprendre, d'expérimenter et d'élargir mon champ de compétences.
            </p>

            <div className="experiences-scroll">
              <span className="scroll-dot"></span>
              DÉFILER POUR DÉCOUVRIR
              <span>↓</span>
            </div>
          </div>
        </section>

        <section className="career-section">
          <div className="career-container">
            <div className="career-heading reveal-item">
              <p className="career-label">01 — PARCOURS & PROJETS</p>
              <h2>Mes expériences</h2>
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
                      {experience.isProject
                        ? "PROJET PERSONNEL / FORMATION"
                        : `EXPÉRIENCE ${String(index + 1).padStart(2, "0")}`}
                    </p>

                    <h3>{experience.company}</h3>
                    <p className="career-role">{experience.role}</p>

                    {experience.link && (
                      <Link
                        to={experience.link}
                        className="career-project-link"
                      >
                        Voir mes réalisations <span>↗</span>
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
              <p className="career-label">02 — FORMATION</p>
              <h2>Mes diplômes</h2>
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
