
import "./Hero.css";
import animoji from "../assets/images/animoji.webp";
import { useI18n } from "../i18n";

function Hero() {
  const { t } = useI18n();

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

            <span className="title-line-two">{t("moi c'est", "I'm")}</span>

            <span className="name">{t("Abissétou !", "Abissétou!")}</span>
          </h1>

          <p className="hero-tag">
            {t("Communication digitale · Création · Web", "Digital communication · Creative · Web")}
          </p>
        </div>

        <div className="hero-image">
          <div className="hero-bubble">
            {t("Bienvenue, faisons connaissance ! 👋", "Welcome, let's get to know each other! 👋")}
          </div>

          <div className="hero-disc">
            <img src={animoji} alt={t("Mon Animoji", "My Animoji")} />
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;
