
import { useEffect, useRef, useState } from "react";

/*
  Fait défiler un chiffre de 0 à sa valeur quand il apparaît à l'écran.
  Garde le texte autour : "+80K", "46,9 %", "€15K", "4 p."…
*/
const PATTERN = /^([^\d]*)([\d]+(?:[.,]\d+)?)(.*)$/;

function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null);
  const match = value.match(PATTERN);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || !PATTERN.test(value)) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (reduce) {
        setProgress(1);
        return;
      }

      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, value]);

  if (!match) return <span>{value}</span>;

  const [, before, number, after] = match;
  // Virgule en français (46,9 %), point en anglais (46.9%)
  const separator = number.includes(",") ? "," : ".";
  const decimals = number.includes(separator) ? number.split(separator)[1].length : 0;
  const target = parseFloat(number.replace(",", "."));
  const current = (target * progress).toFixed(decimals).replace(".", separator);

  return (
    <span ref={ref} aria-label={value}>
      {before}
      {current}
      {after}
    </span>
  );
}

export default CountUp;
