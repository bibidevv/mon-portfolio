
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import { useI18n } from "../i18n";

const marqueeWords = {
  fr: [
    "Communication digitale",
    "Stratégie",
    "Création de contenu",
    "Identité visuelle",
    "Community management",
    "Événementiel",
    "Développement web",
  ],
  en: [
    "Digital communication",
    "Strategy",
    "Content creation",
    "Visual identity",
    "Community management",
    "Events",
    "Web development",
  ],
};

function Home() {
  const mainRef = useReveal();
  const { lang, t, to } = useI18n();
  const words = marqueeWords[lang];

  return (
    <div className="app-container">
      <Navbar />

      <main ref={mainRef}>
        {/* ACCUEIL */}
        <Hero />

        {/* BANDEAU DÉFILANT */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...words, ...words].map((word, index) => (
              <span key={`${word}-${index}`}>{word} ✦</span>
            ))}
          </div>
        </div>

        {/* À PROPOS */}
        <section className="about-section" id="apropos">
          <div className="about-container">
            <p className="about-label">
              {t("UN PEU DE MOI — MON PARCOURS", "A BIT ABOUT ME — MY JOURNEY")}
            </p>

            <h2 className="about-title">
              {t("Un parcours,", "One journey,")}<br />
              <span>{t("mille possibilités.", "a thousand possibilities.")}</span>
            </h2>

            <div className="about-content">
              <p className="reveal-item">
                {t(
                  "Mon point de départ : les langues. Une licence LEA anglais-espagnol, puis un master en communication digitale en alternance, spécialisé en stratégies digitales et innovation. J'en ai gardé une conviction : bien communiquer, c'est savoir traduire. Une idée en message, un message en image, une marque en expérience.",
                  "My starting point: languages. A bachelor's degree in applied foreign languages (English and Spanish), then a work-study master's in digital communication, specialising in digital strategy and innovation. It left me with one conviction: communicating well means knowing how to translate. An idea into a message, a message into an image, a brand into an experience.",
                )}
              </p>

              <p className="reveal-item">
                {t(
                  "Depuis 2021, je construis mon métier sur le terrain, en entreprise comme en freelance : stratégie, création de contenus, community management, identité visuelle, événementiel. Ma polyvalence est ma signature. Je passe de la vision d'ensemble au détail qui fait la différence, sans jamais perdre l'objectif de vue.",
                  "Since 2021, I've been building my craft hands-on, in-house and as a freelancer: strategy, content creation, community management, visual identity, events. Versatility is my signature. I move from the big picture to the detail that makes the difference, without ever losing sight of the goal.",
                )}
              </p>

              <p className="reveal-item">
                {t(
                  "Dernière corde à mon arc : le développement web. Aujourd'hui, une stratégie se pense aussi en pixels et en lignes de code ; je conçois donc des sites au service du message. Curieuse de tout (mode, food, beauté, tech), j'avance avec une envie simple : relever de nouveaux défis, en France comme à l'international.",
                  "The latest string to my bow: web development. Today, a strategy is also shaped in pixels and lines of code, so I build websites that serve the message. Curious about everything (fashion, food, beauty, tech), I'm driven by one simple wish: to take on new challenges, in France and abroad.",
                )}
              </p>
            </div>

            <Link to={to("/experiences")} className="about-button">
              {t("Découvrir mon parcours", "Explore my experience")}
              <span aria-hidden="true">↗</span>
            </Link>

            <p className="about-signature">
              {t(
                "Je donne une histoire et une image aux marques,",
                "I give brands a story and an image,",
              )}{" "}
              <em>
                {t(
                  "et je les fais vivre en vidéo, sur les réseaux et sur le terrain.",
                  "and bring them to life on video, on social media and on the ground.",
                )}
              </em>
            </p>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section className="skills-section" id="competences">
          <div className="skills-container">
            <div className="skills-heading reveal-item">
              <p className="section-label">
                {t("CE QUE JE FAIS — 06 EXPERTISES", "WHAT I DO — 06 AREAS OF EXPERTISE")}
              </p>
              <h2>
                {t("Six expertises,", "Six skills,")}
                <br />
                <em>{t("une seule vision.", "one vision.")}</em>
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
