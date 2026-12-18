
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import NotFound from "./NotFound";
import useReveal from "../hooks/useReveal";
import CountUp from "../components/CountUp";
import { getProject, getProjectsBySection } from "../data/projects";
import { useI18n } from "../i18n";
import "./ProjectPage.css";

/* Taille de la tuile selon le format de l'image */
function tileShape(image, index) {
  if (image.shape) return image.shape;
  const ratio = image.w / image.h;
  if (index === 0 && ratio > 0.45) return "feature";
  if (ratio >= 2.4) return "banner";
  if (ratio >= 1.25) return "wide";
  if (ratio >= 0.8) return "square";
  if (ratio >= 0.42) return "portrait";
  return "tall";
}

const backLinks = {
  experiences: { to: "/experiences", fr: "Retour au parcours", en: "Back to my experience" },
  projets: { to: "/projets", fr: "Retour aux projets", en: "Back to projects" },
  freelance: { to: "/freelance", fr: "Retour au freelance", en: "Back to freelance" },
};

function ProjectPage({ section }) {
  const { slug } = useParams();
  const { lang } = useI18n();
  const project = getProject(section, slug, lang);

  if (!project) return <NotFound />;

  // La clé force une page « neuve » à chaque projet (animations, zoom fermé)
  return <ProjectContent key={slug} project={project} section={section} />;
}

function ProjectContent({ project, section }) {
  const mainRef = useReveal();
  const [openIndex, setOpenIndex] = useState(null);
  const { lang, t, to } = useI18n();

  const siblings = getProjectsBySection(section, { lang });
  const position = siblings.findIndex((item) => item.slug === project.slug);
  const next = siblings[(position + 1) % siblings.length];
  const back = backLinks[section];
  const images = project.images ?? [];

  // Navigation au clavier dans la visionneuse
  useEffect(() => {
    if (openIndex === null) return;

    const handleKey = (event) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") setOpenIndex((i) => (i + 1) % images.length);
      if (event.key === "ArrowLeft") setOpenIndex((i) => (i - 1 + images.length) % images.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [openIndex, images.length]);

  return (
    <div className="app-container">
      <Navbar />

      <main ref={mainRef} className={`project project-${project.color}`}>
        {/* INTRODUCTION */}
        <section className="project-intro">
          <div className="project-intro-container">
            <Link to={to(back.to)} className="project-back">
              ← {back[lang]}
            </Link>

            <p className="project-period">{project.period}</p>

            <h1 className="project-title">
              {project.name}
              {project.subtitle && (
                <>
                  <br />
                  <em>{project.subtitle}</em>
                </>
              )}
            </h1>

            <div className="project-meta">
              <p className="project-role">{project.role}</p>
              <p className="project-text">{project.intro}</p>
            </div>

            {project.missions && (
              <ul className="project-tags" aria-label="Missions">
                {project.missions.map((mission, index) => (
                  <li key={mission} style={{ "--i": index }}>{mission}</li>
                ))}
              </ul>
            )}

            {(project.tools || project.repo) && (
              <div className="project-stack">
                {project.tools && (
                  <>
                    <span className="project-stack-label">&gt; stack</span>
                    <ul aria-label={t("Stack technique", "Tech stack")}>
                      {project.tools.map((tool, index) => (
                        <li key={tool} style={{ "--i": index }}>{tool}</li>
                      ))}
                    </ul>
                  </>
                )}
                {project.repo && (
                  <a
                    className="project-repo"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("Voir le code sur GitHub", "View the code on GitHub")} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {/* CHIFFRES CLÉS */}
        {project.stats && (
          <section className="project-stats">
            {project.stats.map((stat) => (
              <div className="project-stat reveal-item" key={stat.label}>
                <CountUp value={stat.value} />
                <p>{stat.label}</p>
              </div>
            ))}
          </section>
        )}

        {/* RÉCIT DU PROJET */}
        {project.story && (
          <section className="project-story">
            {project.story.map((part, index) => (
              <article
                className="project-story-card reveal-item"
                style={{ "--delay": `${index * 0.12}s` }}
                key={part.label}
              >
                <p className="section-label">{part.label}</p>
                <h2>
                  {part.title}
                  <br />
                  <em>{part.highlight}</em>
                </h2>
                <p className="project-story-text">{part.text}</p>
                <ul>
                  {part.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        )}

        {/* GALERIE */}
        <section className="project-gallery-section">
          <div className="project-container">
            <div className="project-heading reveal-item">
              <p className="section-label">{t("LES RÉALISATIONS", "THE WORK")}</p>
              <h2>
                {t("En", "In")} <em>{t("images.", "pictures.")}</em>
              </h2>
            </div>

            {images.length > 0 ? (
              <div className="bento">
                {images.map((image, index) => (
                  <figure
                    className={`bento-item bento-${tileShape(image, index)} reveal-item`}
                    style={{ "--delay": `${(index % 4) * 0.08}s` }}
                    key={image.src}
                  >
                    <button
                      type="button"
                      className="bento-button"
                      onClick={() => setOpenIndex(index)}
                      aria-label={`${t("Agrandir :", "Enlarge:")} ${image.caption}`}
                    >
                      <img
                        src={image.src}
                        alt={image.caption}
                        width={image.w}
                        height={image.h}
                        loading="lazy"
                      />
                    </button>
                    <figcaption>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {image.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="project-soon reveal-item">
                <span className="project-soon-shape" aria-hidden="true">✺</span>
                <p className="project-soon-title">
                  {t("Visuels", "Visuals")} <em>{t("en préparation.", "in the works.")}</em>
                </p>
                <p>
                  {t(
                    "Je sélectionne les plus belles réalisations de ce projet. Revenez très vite pour les découvrir !",
                    "I'm selecting the best work from this project. Come back soon to see it!",
                  )}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* PROJET SUIVANT */}
        {next && next.slug !== project.slug && (
          <Link to={to(`/${section}/${next.slug}`)} className="project-next">
            <span className="project-next-label">{t("PROJET SUIVANT", "NEXT PROJECT")}</span>
            <span className="project-next-name">
              {next.name} <span aria-hidden="true">→</span>
            </span>
          </Link>
        )}
      </main>

      {/* VISIONNEUSE */}
      {openIndex !== null && images[openIndex] && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[openIndex].caption}
          onClick={() => setOpenIndex(null)}
        >
          <button type="button" className="lightbox-close" aria-label={t("Fermer", "Close")}>
            ✕
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              aria-label={t("Image précédente", "Previous image")}
              onClick={(event) => {
                event.stopPropagation();
                setOpenIndex((openIndex - 1 + images.length) % images.length);
              }}
            >
              ←
            </button>
          )}

          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img src={images[openIndex].src} alt={images[openIndex].caption} />
            <figcaption>
              {openIndex + 1} / {images.length} · {images[openIndex].caption}
            </figcaption>
          </figure>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              aria-label={t("Image suivante", "Next image")}
              onClick={(event) => {
                event.stopPropagation();
                setOpenIndex((openIndex + 1) % images.length);
              }}
            >
              →
            </button>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default ProjectPage;
