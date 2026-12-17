
import Navbar from "../components/navbar";
import CustomCursor from "../components/customCursor";
import Services from "../components/Services";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import "./Freelance.css";

const steps = [
  {
    number: "01",
    title: "On fait connaissance",
    text: "Vous me parlez de votre projet, de vos objectifs et de votre univers. J'écoute, je pose (beaucoup) de questions.",
  },
  {
    number: "02",
    title: "J'imagine",
    text: "Je vous propose une stratégie et des pistes créatives adaptées à votre cible et à votre budget.",
  },
  {
    number: "03",
    title: "On donne vie au projet",
    text: "Création, mise en ligne, animation : on avance ensemble, étape par étape, jusqu'au résultat.",
  },
];

function Freelance() {
  const mainRef = useReveal();

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <main ref={mainRef}>
        {/* INTRODUCTION */}
        <section className="freelance-intro">
          <div className="freelance-intro-container">
            <p className="freelance-label">MON UNIVERS FREELANCE</p>

            <h1 className="freelance-title">
              Votre com',
              <br />
              <em>en mieux.</em>
            </h1>

            <p className="freelance-description">
              Marques, associations, entrepreneur·es : je vous accompagne pour
              construire une communication qui vous ressemble, de la stratégie
              jusqu'au moindre visuel.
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
                Mes <em>services</em>
              </h2>
            </div>

            <Services />
          </div>
        </section>

        {/* MÉTHODE */}
        <section className="freelance-method">
          <div className="freelance-container">
            <div className="freelance-heading reveal-item">
              <p className="section-label">02 — COMMENT ON TRAVAILLE</p>
              <h2>
                Simple, <em>en trois temps.</em>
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
