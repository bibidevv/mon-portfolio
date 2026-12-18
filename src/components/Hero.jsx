
import "./Hero.css";
import animoji from "../assets/images/animoji.webp";

function Hero() {
  return (
    <section className="hero" id="accueil">
      {/* Formes graphiques décoratives */}
      <div className="hero-shapes" aria-hidden="true">
        <span className="shape shape-circle"></span>
        <span className="shape shape-star">✺</span>
        <span className="shape shape-pill"></span>
        <span className="shape shape-sparkle">✦</span>
      </div>

      <div className="hero-content">

        <div className="hero-text">
          <h1 className="hero-title">
            <span className="title-line-one">Hello,</span>

            <span className="title-line-two">moi c'est</span>

            <span className="name">Abissétou !</span>
          </h1>

          <p className="hero-tag">Communication digitale · Création · Web</p>
        </div>

        <div className="hero-image">
          <div className="hero-bubble">
            Bienvenue, faisons connaissance ! 👋
          </div>

          <div className="hero-disc">
            <img src={animoji} alt="Mon Animoji" />
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;
