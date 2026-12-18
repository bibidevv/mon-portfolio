import { useLocation } from "react-router-dom";

/*
  Deux langues : le français à la racine (/), l'anglais sous /en.
  t("texte FR", "EN text") renvoie le texte de la langue courante,
  to("/experiences") renvoie l'adresse dans la langue courante.
*/

export const getLang = (pathname) =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";

export const localizePath = (path, lang) => {
  if (lang !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
};

/* Même page, dans l'autre langue */
export const switchLangPath = (pathname, lang) => {
  const base =
    getLang(pathname) === "en" ? pathname.replace(/^\/en/, "") || "/" : pathname;
  return localizePath(base, lang);
};

export function useI18n() {
  const { pathname } = useLocation();
  const lang = getLang(pathname);

  return {
    lang,
    t: (fr, en) => (lang === "en" ? en : fr),
    to: (path) => localizePath(path, lang),
  };
}
