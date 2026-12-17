
import { Link } from "react-router-dom";
import { getProjectsBySection } from "../data/projects";
import "./projectCards.css";

/* Grille de cartes vers les pages projets d'une section */
function ProjectCards({ section }) {
  const projects = getProjectsBySection(section);

  return (
    <div className="project-cards">
      {projects.map((project) => {
        const cover = project.images?.[0];

        return (
          <Link
            to={`/${section}/${project.slug}`}
            className={`project-card project-card-${project.color} reveal-item`}
            key={project.slug}
          >
            <div className="project-card-cover">
              {cover ? (
                <img src={cover.src} alt="" loading="lazy" />
              ) : (
                <span className="project-card-soon">
                  <span aria-hidden="true">✺</span>
                  Visuels à venir
                </span>
              )}
            </div>

            <div className="project-card-body">
              <h3>{project.name}</h3>
              <p>{project.role}</p>
              <span className="project-card-arrow" aria-hidden="true">↗</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default ProjectCards;
