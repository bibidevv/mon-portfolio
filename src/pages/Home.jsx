
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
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
                Mon point de départ : les langues. Une licence LEA
                anglais-espagnol, puis un master en communication digitale en
                alternance, spécialisé en stratégies digitales et innovation.
                J'en ai gardé une conviction : bien communiquer, c'est savoir
                traduire. Une idée en message, un message en image, une marque
                en expérience.
              </p>

              <p className="reveal-item">
                Depuis 2021, je construis mon métier sur le terrain, en
                entreprise comme en freelance : stratégie, création de
                contenus, community management, identité visuelle,
                événementiel. Ma polyvalence est ma signature. Je passe de la
                vision d'ensemble au détail qui fait la différence, sans
                jamais perdre l'objectif de vue.
              </p>

              <p className="reveal-item">
                Dernière corde à mon arc : le développement web. Aujourd'hui,
                une stratégie se pense aussi en pixels et en lignes de code ;
                je conçois donc des sites au service du message. Curieuse de
                tout (mode, food, beauté, tech), j'avance avec une envie
                simple : relever de nouveaux défis, en France comme à
                l'international.
              </p>
            </div>

            <Link to="/experiences" className="about-button">
              Découvrir mon parcours
              <span aria-hidden="true">↗</span>
            </Link>

            <p className="about-signature">
              Je donne une histoire et une image aux marques,{" "}
              <em>
                et je les fais vivre en vidéo, sur les réseaux et sur le
                terrain.
              </em>
            </p>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section className="skills-section" id="competences">
          <div className="skills-container">
            <div className="skills-heading reveal-item">
              <p className="section-label">CE QUE JE FAIS — 06 EXPERTISES</p>
              <h2>
                Six expertises,
                <br />
                <em>une seule vision.</em>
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
