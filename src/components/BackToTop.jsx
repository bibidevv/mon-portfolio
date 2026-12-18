
import { useEffect, useState } from "react";
import "./backToTop.css";

/* Bouton rond qui ramène en haut, avec un anneau de progression de lecture */
function BackToTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const visible = progress > 0.08;

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? "is-visible" : ""}`}
      style={{ "--progress": `${Math.round(progress * 360)}deg` }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Revenir en haut de la page"
      tabIndex={visible ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}

export default BackToTop;
