
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import CustomCursor from "../components/customCursor";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";

const marqueeWords = [
  "Communication digitale",
  "Stratégie",
  "Création de contenu",
  "Identité visuelle",
  "Community management",
  "Événementiel",
  "Développement web",
];

function Home() {
  const mainRef = useReveal();

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <main ref={mainRef}>
        {/* ACCUEIL */}
        <Hero />

        {/* BANDEAU DÉFILANT */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeWords, ...marqueeWords].map((word, index) => (
              <span key={`${word}-${index}`}>{word} ✦</span>
            ))}
          </div>
        </div>

        {/* À PROPOS */}
        <section className="about-section" id="apropos">
          <div className="about-container">
            <p className="about-label">
              UN PEU DE MOI — MON PARCOURS
            </p>

            <h2 className="about-title">
              Un parcours,<br />
              <span>mille possibilités.</span>
            </h2>

            <div className="about-content">
              <p className="reveal-item">
                J'ai toujours été attirée par les univers créatifs, le visuel
                et tout ce qui touche au digital. Curieuse de nature, j'ai
                commencé par une licence en langues étrangères, avant de
                poursuivre avec un master en communication digitale en
                alternance. Un parcours qui m'a ouvert à différents horizons
                et a nourri mon envie de créer.
              </p>

              <p className="reveal-item">
                De mes premières expériences en entreprise à mes aventures en
                freelance, j'ai touché à beaucoup de choses : stratégie de
                communication, création de contenu, identité visuelle,
                accompagnement client… J'aime cette polyvalence, passer d'une
                idée à un projet concret et ne pas rester enfermée dans une
                seule case. En résumé : je suis plutôt du genre couteau suisse !
              </p>

              <p className="reveal-item">
                Et comme je ne tiens pas vraiment en place, je me suis aussi
                lancée dans le développement web pour ajouter une corde à mon
                arc. Mode, food, beauté, tech : j'adore apprendre, tester et
                découvrir. Aujourd'hui, j'ai envie de continuer à évoluer, de
                relever de nouveaux défis et de vivre de belles expériences,
                en France comme à l'international.
              </p>
            </div>

            <Link to="/experiences" className="about-button">
              Découvrir mon parcours
              <span aria-hidden="true">↗</span>
            </Link>

            <p className="about-signature">
              Curieuse par nature. <em>Créative par passion.</em> Couteau
              suisse par expérience.
            </p>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section className="skills-section" id="competences">
          <div className="skills-container">
            <div className="skills-heading reveal-item">
              <p className="section-label">CE QUE JE FAIS — 06 SUPER-POUVOIRS</p>
              <h2>
                Une seule personne,
                <br />
                <em>plein de casquettes.</em>
              </h2>
            </div>

            <Services />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
