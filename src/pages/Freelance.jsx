
import Navbar from "../components/navbar";
import Services from "../components/Services";
import ProjectCards from "../components/ProjectCards";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import { useI18n } from "../i18n";
import "./Freelance.css";

const steps = {
  fr: [
    {
      number: "01",
      title: "Écouter",
      text: "Un premier échange pour comprendre votre projet, vos enjeux, votre cible et vos contraintes. Les bonnes questions avant les bonnes réponses.",
    },
    {
      number: "02",
      title: "Imaginer",
      text: "Une recommandation claire : stratégie, pistes créatives, planning et budget. Vous savez exactement où l'on va, et pourquoi.",
    },
    {
      number: "03",
      title: "Déployer",
      text: "Création, mise en ligne, animation, suivi des résultats. On avance ensemble et on ajuste en cours de route.",
    },
  ],
  en: [
    {
      number: "01",
      title: "Listen",
      text: "A first conversation to understand your project, your challenges, your audience and your constraints. The right questions before the right answers.",
    },
    {
      number: "02",
      title: "Imagine",
      text: "A clear recommendation: strategy, creative directions, timeline and budget. You know exactly where we're going, and why.",
    },
    {
      number: "03",
      title: "Deliver",
      text: "Creation, launch, community management, results tracking. We move forward together and adjust along the way.",
    },
  ],
};

function Freelance() {
  const mainRef = useReveal();
  const { lang, t } = useI18n();

  return (
    <div className="app-container">
      <Navbar />

      <main ref={mainRef}>
        {/* INTRODUCTION */}
        <section className="freelance-intro">
          <div className="freelance-intro-container">
            <p className="freelance-label">
              {t("BISUALS · MON AUTO-ENTREPRISE", "BISUALS · MY OWN BUSINESS")}
            </p>

            <h1 className="freelance-title">
              {t("Votre com',", "Your comms,")}
              <br />
              <em>{t("en mieux.", "only better.")}</em>
            </h1>

            <p className="freelance-description">
              {t("J'ai créé", "I founded")} <strong>Bisuals</strong>
              {t(
                ", mon auto-entreprise, pour accompagner marques, associations et entrepreneur·es. Je conçois une communication qui vous ressemble et qui sert vos objectifs, de la stratégie jusqu'au dernier pixel.",
                ", my own business, to support brands, non-profits and entrepreneurs. I design communication that reflects who you are and serves your goals, from strategy down to the last pixel.",
              )}
            </p>

            <a href="#contact" className="freelance-button">
              {t("Discutons de votre projet", "Let's talk about your project")} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="freelance-badge" aria-hidden="true">
            <span>100 %</span>
            {t("sur-mesure", "tailor-made")}
          </div>
        </section>

        {/* SERVICES */}
        <section className="freelance-services">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">{t("01 — CE QUE JE PROPOSE", "01 — WHAT I OFFER")}</p>
              <h2>
                {t("Ce que je fais", "What I can do")}
                <br />
                <em>{t("pour vous.", "for you.")}</em>
              </h2>
            </div>

            <Services />
          </div>
        </section>

        {/* PROJETS */}
        <section className="freelance-projects">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">
                {t("02 — ILS M'ONT FAIT CONFIANCE", "02 — THEY TRUSTED ME")}
              </p>
              <h2>
                {t("Mes projets", "My freelance")}
                <br />
                <em>{t("freelance.", "projects.")}</em>
              </h2>
            </div>

            <ProjectCards section="freelance" />
          </div>
        </section>

        {/* MÉTHODE */}
        <section className="freelance-method">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">
                {t("03 — COMMENT ON TRAVAILLE", "03 — HOW WE WORK")}
              </p>
              <h2>
                {t("Une méthode,", "One method,")} <em>{t("trois temps.", "three steps.")}</em>
              </h2>
            </div>

            <div className="method-list">
              {steps[lang].map((step) => (
                <article className="method-step reveal-item" key={step.number}>
                  <span className="method-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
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

export default Freelance;
