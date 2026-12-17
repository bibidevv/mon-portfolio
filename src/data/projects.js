/*
  Toutes mes réalisations.
  - section : "experiences" ou "freelance" (définit l'adresse de la page)
  - images : fichiers rangés dans public/projets/<slug>/
  - un projet sans images affiche un bloc « visuels à venir »
*/

const img = (slug, count, captions) =>
  captions.slice(0, count).map((caption, index) => ({
    src: `/projets/${slug}/${String(index + 1).padStart(2, "0")}.webp`,
    caption,
  }));

const projects = [
  /* ========== EXPÉRIENCES ========== */
  {
    slug: "skale",
    section: "experiences",
    name: "SKALE",
    subtitle: "Antony & Orléans",
    period: "Sept. 2026 — aujourd'hui",
    role: "Chargée de communication et événementiel",
    color: "orange",
    intro:
      "Mon poste actuel : je pilote la communication et l'événementiel de SKALE sur ses deux sites, à Antony et à Orléans.",
    missions: ["Communication", "Événementiel", "Réseaux sociaux"],
    images: [],
  },
  {
    slug: "souk-sonore",
    section: "experiences",
    name: "Souk Sonore",
    subtitle: "Trois cultures, un voyage.",
    period: "2026",
    role: "Projet web · conception & développement",
    color: "orange",
    intro:
      "Le site d'un festival de musiques, de l'identité visuelle jusqu'au code. J'ai conçu la charte, maquetté chaque page sur Figma, modélisé la base de données puis développé le site final.",
    missions: ["Charte graphique", "Maquettes Figma", "Base de données", "Développement"],
    tools: ["Figma", "React", "Tailwind CSS", "SQL"],
    images: img("souk-sonore", 6, [
      "Aperçu du site final, développé en React, Tailwind CSS et SQL",
      "Charte graphique : palette, typographies et logo",
      "Maquette Figma du site",
      "Maquettes de la billetterie et de la page contact",
      "Flyer de la programmation du festival",
      "Modèles de données : conceptuel, logique et physique",
    ]),
  },
  {
    slug: "shadee",
    section: "experiences",
    name: "Shadee",
    subtitle: "Ton assistant makeup sur-mesure.",
    period: "2026",
    role: "Projet web · UX/UI & base de données",
    color: "pink",
    intro:
      "Une plateforme qui aide chacune à trouver le maquillage fait pour elle. Du moodboard à la maquette responsive, en passant par la structure des données.",
    missions: ["Moodboard", "Charte graphique", "Maquettes desktop & mobile", "Base de données"],
    tools: ["Figma", "SQL"],
    images: img("shadee", 3, [
      "Moodboard, charte graphique et styleguide",
      "Maquette de la page d'accueil, version desktop et mobile",
      "Modèles de données : conceptuel, logique et physique",
    ]),
  },
  {
    slug: "team-reussite",
    section: "experiences",
    name: "Team Réussite",
    subtitle: "Entrepreneurs sportifs de haut niveau",
    period: "Sept. 2024 — Oct. 2025",
    role: "Responsable communication",
    color: "yellow",
    intro:
      "Responsable de la communication du programme : j'ai repensé ses supports clés pour les rendre plus clairs, plus courts et plus percutants.",
    missions: ["Plaquette", "Site web", "Newsletter"],
    stats: [
      { value: "4 p.", label: "au lieu de 19 pour la nouvelle plaquette" },
      { value: "60 %", label: "de taux d'ouverture moyen de la newsletter" },
    ],
    images: img("team-reussite", 4, [
      "Refonte de la plaquette : une version synthétique de 4 pages au lieu de 19",
      "Maquette du site Team Réussite v2",
      "Maquette du site Team Réussite v2, pages intérieures",
      "Newsletters IME et Team Réussite",
    ]),
  },
  {
    slug: "ime",
    section: "experiences",
    name: "IME",
    subtitle: "Le mentorat pour la croissance",
    period: "Sept. 2024 — Oct. 2025",
    role: "Chargée de missions communication, marketing et événementiel",
    color: "pink",
    intro:
      "Une mission à 360° : identité visuelle, événements, newsletter, LinkedIn et site web. Objectif : une image cohérente et une communauté plus engagée.",
    missions: ["Charte graphique", "Événementiel", "Newsletter", "LinkedIn", "Site web"],
    stats: [
      { value: "46,9 %", label: "de taux d'ouverture moyen de la newsletter" },
      { value: "+15 %", label: "d'abonné·es sur LinkedIn" },
    ],
    images: img("ime", 5, [
      "Définition de la charte graphique : logos, typographies, couleurs",
      "Invitations pour les événements",
      "Exemples de posts LinkedIn",
      "Bannières pour le site web",
      "Newsletters IME et Team Réussite",
    ]),
  },
  {
    slug: "annonces-medicales",
    section: "experiences",
    name: "Annonces-médicales.com",
    subtitle: "Annonces pour les professionnels de santé",
    period: "Sept. 2023 — Sept. 2024",
    role: "Chargée de communication et développement e-business",
    color: "orange",
    intro:
      "Entre contenus sociaux et supports pour les clients : j'ai fait grandir la présence de la marque sur Instagram et conçu des visuels sur-mesure pour ses annonceurs.",
    missions: ["Instagram", "Bannières clients", "Infographies"],
    stats: [{ value: "+200", label: "abonné·es sur Instagram" }],
    images: img("annonces-medicales", 3, [
      "Feed et posts Instagram (visuels + wording)",
      "Designs de bannières pour les clients",
      "Infographie et fiche de poste",
    ]),
  },
  {
    slug: "la-black-en-rose",
    section: "experiences",
    name: "La Black en Rose",
    period: "Juil. — Déc. 2021",
    role: "Assistante responsable community management et rédaction",
    color: "pink",
    intro:
      "Ma première expérience en communication : création et rédaction de posts Instagram pour faire vivre la ligne éditoriale du compte.",
    missions: ["Community management", "Rédaction", "Instagram"],
    images: img("la-black-en-rose", 3, [
      "Exemples de posts pour le compte Instagram",
      "Exemples de posts pour le compte Instagram",
      "Exemples de posts pour le compte Instagram",
    ]),
  },

  /* ========== FREELANCE ========== */
  {
    slug: "douceurs-teranga",
    section: "freelance",
    name: "Douceurs Teranga",
    period: "Freelance",
    role: "Identité visuelle & réseaux sociaux",
    color: "yellow",
    intro:
      "Une charte simplifiée pour gagner en lisibilité, de nouveaux menus, des flyers de vente flash et une présence sociale qui a explosé.",
    missions: ["Refonte de charte", "Menus", "Flyers", "Réseaux sociaux"],
    stats: [
      { value: "+80K", label: "likes cumulés sur deux plateformes" },
      { value: "+600K", label: "vues cumulées sur deux plateformes" },
    ],
    images: img("douceurs-teranga", 5, [
      "Présence sur les réseaux sociaux",
      "Nouvelle charte graphique, simplifiée pour plus de lisibilité",
      "Ancienne charte graphique : trop de polices différentes",
      "Menus : avant / après la nouvelle charte",
      "Flyers pour les ventes flash de plats",
    ]),
  },
  {
    slug: "madoudinette",
    section: "freelance",
    name: "Madoudinette",
    period: "Freelance",
    role: "Projet freelance",
    color: "pink",
    intro: "Les visuels de ce projet arrivent très bientôt.",
    images: [],
  },
  {
    slug: "mariage",
    section: "freelance",
    name: "Mariage · Papeterie",
    subtitle: "Univers wax, élégance et convivialité",
    period: "Freelance",
    role: "Direction artistique & papeterie événementielle",
    color: "orange",
    intro:
      "Toute la papeterie d'un mariage, pensée comme un univers : affiches, menus, étiquettes et animations pour faire vivre la fête du cocktail au dessert.",
    missions: ["Affiches", "Menus", "Étiquettes", "Animations"],
    images: img("mariage", 8, [
      "Affiches pour les animations culinaires (A4)",
      "Affiches pour le cocktail et le buffet des desserts",
      "Affiches pour les centres de table (A5)",
      "Leaflet pour le plat principal à découper (A4)",
      "Affiches pour les animations (A4)",
      "Affiches pour l'animation quiz en centre de table",
      "Étiquettes pour les boissons",
      "Étiquettes pour l'animation musique et les pochons cadeaux",
    ]),
  },
  {
    slug: "mariage-2",
    section: "freelance",
    name: "Mariage n°2",
    period: "Freelance",
    role: "Papeterie événementielle",
    color: "yellow",
    intro: "Les visuels de ce projet arrivent très bientôt.",
    images: [],
  },
];

export const getProject = (section, slug) =>
  projects.find((project) => project.section === section && project.slug === slug);

export const getProjectsBySection = (section) =>
  projects.filter((project) => project.section === section);

export default projects;
