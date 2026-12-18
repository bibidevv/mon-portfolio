
import { useI18n } from "../i18n";
import "./footer.css";

const EMAIL = "abissetou.tounkara@hotmail.com";

function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer" id="contact">
      {/* APPEL À LA PRISE DE CONTACT */}
      <div className="footer-cta">
        <span className="footer-sticker" aria-hidden="true">
          ✦ {t("Disponible immédiatement", "Available now")} ✦
        </span>

        <h2 className="footer-title">
          {t("À la recherche d'un CDI", "Looking for a full-time role")}
          <br />
          <em>{t("en brand content ou communication.", "in brand content or communications.")}</em>
        </h2>

        <a href={`mailto:${EMAIL}`} className="footer-email">
          {EMAIL}
        </a>

        <div className="footer-actions">
          <a href={`mailto:${EMAIL}`} className="footer-button footer-button-main">
            {t("M'écrire un e-mail", "Email me")} <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/abissetou-tounkara-718365193/"
            target="_blank"
            rel="noreferrer"
            className="footer-button"
          >
            {t("Me suivre sur LinkedIn", "Follow me on LinkedIn")} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-top">
          <span className="footer-logo">AT.</span>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/abissetou-tounkara-718365193/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>

            <a href="https://github.com/bibidevv" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Abissétou Tounkara. {t("Tous droits réservés.", "All rights reserved.")}</span>
          <span>{t("Codé avec ♥ et beaucoup de curiosité.", "Coded with ♥ and lots of curiosity.")}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
