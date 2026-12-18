
import { useLocation } from "react-router-dom";
import "./pageTransition.css";

const colors = ["var(--color-pink)", "var(--color-yellow)", "var(--color-orange)"];

/*
  À chaque changement de page :
  un rideau coloré balaie l'écran, puis la page apparaît en douceur.
*/
function PageTransition({ children }) {
  const { pathname } = useLocation();
  const color = colors[pathname.length % colors.length];

  return (
    <div key={pathname} className="page-transition">
      <div className="page-curtain" style={{ "--curtain": color }} aria-hidden="true">
        <span>AT.</span>
      </div>
      <div className="page-content">{children}</div>
    </div>
  );
}

export default PageTransition;
