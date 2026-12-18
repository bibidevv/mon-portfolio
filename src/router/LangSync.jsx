import { useEffect } from "react";
import { useI18n } from "../i18n";

const meta = {
  fr: {
    title: "Abissétou Tounkara · Communication digitale",
    description:
      "Portfolio d'Abissétou Tounkara : communication digitale, création de contenu, événementiel et développement web.",
  },
  en: {
    title: "Abissétou Tounkara · Digital communication",
    description:
      "Abissétou Tounkara's portfolio: digital communication, content creation, events and web development.",
  },
};

/* Langue du document, titre et description selon la langue de la page */
function LangSync() {
  const { lang } = useI18n();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta[lang].description);
  }, [lang]);

  return null;
}

export default LangSync;
