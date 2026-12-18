
import Navbar from "../components/navbar";
import Services from "../components/Services";
import ProjectCards from "../components/ProjectCards";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import "./Freelance.css";

const steps = [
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
];

function Freelance() {
  const mainRef = useReveal();

  return (
    <div className="app-container">
      <Navbar />

      <main ref={mainRef}>
        {/* INTRODUCTION */}
        <section className="freelance-intro">
          <div className="freelance-intro-container">
            <p className="freelance-label">BISUALS · MON AUTO-ENTREPRISE</p>

            <h1 className="freelance-title">
              Votre com',
              <br />
              <em>en mieux.</em>
            </h1>

            <p className="freelance-description">
              J'ai créé <strong>Bisuals</strong>, mon auto-entreprise, pour
              accompagner marques, associations et entrepreneur·es. Je conçois
              une communication qui vous ressemble et qui sert vos objectifs,
              de la stratégie jusqu'au dernier pixel.
            </p>

            <a href="#contact" className="freelance-button">
              Discutons de votre projet <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="freelance-badge" aria-hidden="true">
            <span>100 %</span>
            sur-mesure
          </div>
        </section>

        {/* SERVICES */}
        <section className="freelance-services">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">01 — CE QUE JE PROPOSE</p>
              <h2>
                Ce que je fais
                <br />
                <em>pour vous.</em>
              </h2>
            </div>

            <Services />
          </div>
        </section>

        {/* PROJETS */}
        <section className="freelance-projects">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">02 — ILS M'ONT FAIT CONFIANCE</p>
              <h2>
                Mes projets
                <br />
                <em>freelance.</em>
              </h2>
            </div>

            <ProjectCards section="freelance" />
          </div>
        </section>

        {/* MÉTHODE */}
        <section className="freelance-method">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">03 — COMMENT ON TRAVAILLE</p>
              <h2>
                Une méthode, <em>trois temps.</em>
              </h2>
            </div>

            <div className="method-list">
              {steps.map((step) => (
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
