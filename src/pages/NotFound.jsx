
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useI18n } from "../i18n";
import "./NotFound.css";

/* Page affichée pour les réalisations pas encore en ligne
   et pour toute adresse inconnue */
function NotFound() {
  const { t, to } = useI18n();

  return (
    <div className="app-container">
      <Navbar />

      <main className="soon">
        <span className="soon-shape" aria-hidden="true">✺</span>

        <p className="section-label">{t("EN COULISSES", "BEHIND THE SCENES")}</p>

        <h1 className="soon-title">
          {t("Ça arrive", "Coming")} <em>{t("très bientôt !", "very soon!")}</em>
        </h1>

        <p className="soon-text">
          {t(
            "Cette page est en préparation. Je peaufine les derniers détails pour présenter ce projet comme il le mérite. Revenez vite !",
            "This page is in the works. I'm polishing the final details to present this project the way it deserves. Come back soon!",
          )}
        </p>

        <div className="soon-actions">
          <Link to={to("/experiences")} className="soon-button">
            ← {t("Retour au parcours", "Back to my experience")}
          </Link>
          <Link to={to("/")} className="soon-link">
            {t("Accueil", "Home")}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;
