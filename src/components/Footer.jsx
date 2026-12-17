
import "./footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      {/* APPEL À LA PRISE DE CONTACT */}
      <div className="footer-cta">
        <span className="footer-sticker" aria-hidden="true">
          ✦ Dispo pour de nouveaux projets ✦
        </span>

        <h2 className="footer-title">
          Un projet, une idée,
          <br />
          <em>une envie ?</em> Parlons-en !
        </h2>

        <div className="footer-actions">
          <a
            href="https://www.linkedin.com/in/abissetou-tounkara-718365193/"
            target="_blank"
            rel="noreferrer"
            className="footer-button footer-button-main"
          >
            M'écrire sur LinkedIn <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://github.com/bibidevv"
            target="_blank"
            rel="noreferrer"
            className="footer-button"
          >
            Voir mon GitHub <span aria-hidden="true">↗</span>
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
          <span>© 2026 Abissétou Tounkara. Tous droits réservés.</span>
          <span>Codé avec ♥ et beaucoup de curiosité.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
