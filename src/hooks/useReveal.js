import { useEffect, useRef } from "react";

/*
  Fait apparaître en douceur les éléments .reveal-item
  quand ils entrent dans l'écran.
*/
function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const elements = ref.current?.querySelectorAll(".reveal-item");

    if (!elements || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => {
      element.classList.add("reveal-ready");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return ref;
}

export default useReveal;
