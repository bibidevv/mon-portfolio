
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import CustomCursor from "../components/customCursor";
import Footer from "../components/Footer";
import NotFound from "./NotFound";
import useReveal from "../hooks/useReveal";
import { getProject, getProjectsBySection } from "../data/projects";
import "./ProjectPage.css";

const backLinks = {
  experiences: { to: "/experiences", label: "Retour au parcours" },
  freelance: { to: "/freelance", label: "Retour au freelance" },
};

function ProjectPage({ section }) {
  const { slug } = useParams();
  const project = getProject(section, slug);

  if (!project) return <NotFound />;

  // La clé force une page « neuve » à chaque projet (animations, zoom fermé)
  return <ProjectContent key={slug} project={project} section={section} />;
}

function ProjectContent({ project, section }) {
  const mainRef = useReveal();
  const [openIndex, setOpenIndex] = useState(null);

  const siblings = getProjectsBySection(section);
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
      <CustomCursor />
      <Navbar />

      <main ref={mainRef} className={`project project-${project.color}`}>
        {/* INTRODUCTION */}
        <section className="project-intro">
          <div className="project-intro-container">
            <Link to={back.to} className="project-back">
              ← {back.label}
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
                {project.missions.map((mission) => (
                  <li key={mission}>{mission}</li>
                ))}
                {project.tools?.map((tool) => (
                  <li key={tool} className="project-tool">
                    {tool}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* CHIFFRES CLÉS */}
        {project.stats && (
          <section className="project-stats">
            {project.stats.map((stat) => (
              <div className="project-stat reveal-item" key={stat.label}>
                <span>{stat.value}</span>
                <p>{stat.label}</p>
              </div>
            ))}
          </section>
        )}

        {/* GALERIE */}
        <section className="project-gallery-section">
          <div className="project-container">
            <div className="project-heading reveal-item">
              <p className="section-label">LES RÉALISATIONS</p>
              <h2>
                En <em>images.</em>
              </h2>
            </div>

            {images.length > 0 ? (
              <div className="project-gallery">
                {images.map((image, index) => (
                  <figure className="project-figure reveal-item" key={image.src}>
                    <button
                      type="button"
                      className="project-zoom"
                      onClick={() => setOpenIndex(index)}
                      aria-label={`Agrandir : ${image.caption}`}
                    >
                      <img src={image.src} alt={image.caption} loading="lazy" />
                      <span className="project-zoom-icon" aria-hidden="true">＋</span>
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
                  Visuels <em>en préparation.</em>
                </p>
                <p>
                  Je sélectionne les plus belles réalisations de ce projet.
                  Revenez très vite pour les découvrir !
                </p>
              </div>
            )}
          </div>
        </section>

        {/* PROJET SUIVANT */}
        {next && next.slug !== project.slug && (
          <Link to={`/${section}/${next.slug}`} className="project-next">
            <span className="project-next-label">PROJET SUIVANT</span>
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
          <button type="button" className="lightbox-close" aria-label="Fermer">
            ✕
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              aria-label="Image précédente"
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
              aria-label="Image suivante"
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
