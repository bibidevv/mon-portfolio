
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import CustomCursor from "../components/customCursor";
import Footer from "../components/Footer";
import "./NotFound.css";

/* Page affichée pour les réalisations pas encore en ligne
   et pour toute adresse inconnue */
function NotFound() {
  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <main className="soon">
        <span className="soon-shape" aria-hidden="true">✺</span>

        <p className="section-label">EN COULISSES</p>

        <h1 className="soon-title">
          Ça arrive <em>très bientôt !</em>
        </h1>

        <p className="soon-text">
          Cette page est en préparation. Je peaufine les derniers détails
          pour présenter ce projet comme il le mérite. Revenez vite !
        </p>

        <div className="soon-actions">
          <Link to="/experiences" className="soon-button">
            ← Retour au parcours
          </Link>
          <Link to="/" className="soon-link">
            Accueil
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;
