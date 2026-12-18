/*
  Toutes mes réalisations.
  - section : "experiences", "projets" ou "freelance" (définit l'adresse de la page)
  - images : fichiers rangés dans public/projets/<slug>/, listés dans gallery.json
  - un projet sans images affiche un bloc « visuels à venir »
*/

import gallery from "./gallery.json";

/* Les visuels de chaque projet (fichier, dimensions, légende) sont dans gallery.json */
const img = (slug) => gallery[slug] ?? [];

const projects = [
  /* ========== EXPÉRIENCES ========== */
  {
    slug: "skale",
    section: "experiences",
    name: "SKALE",
    subtitle: "Antony",
    period: "Sept. 2026 — Nov. 2026",
    role: "Chargée de communication et événementiel",
    color: "orange",
    intro:
      "Chez SKALE Antony, j'ai porté la communication et l'événementiel à destination des étudiants, avec un double objectif : faire grandir la notoriété de l'école et faire vivre le campus en impliquant les élèves. Des événements organisés de A à Z en autonomie, des flyers aux vidéos pour les réseaux sociaux, une communauté WhatsApp pour toute la promotion, et des campagnes SMS et e-mailing segmentées pour soutenir aussi les inscriptions.",
    missions: ["Communication", "Organisation d'événements", "Création de flyers", "Vidéos réseaux sociaux", "Communauté WhatsApp", "Programme ambassadeurs", "Campagnes SMS", "E-mailing", "Segmentation des cibles"],
    stats: [
      { value: "70 %", label: "de taux de participation moyen aux événements" },
      { value: "80 %", label: "de satisfaction des élèves, d'après une étude réalisée" },
      { value: "50 %", label: "de taux d'ouverture sur les campagnes e-mailing" },
    ],
    story: [
      {
        label: "01 — LES ÉVÉNEMENTS",
        title: "Des événements pensés",
        highlight: "de A à Z, en autonomie.",
        text: "J'ai géré seule l'organisation de chaque événement, de l'idée au jour J, et créé tous les flyers pour donner envie aux élèves de venir. Pour m'appuyer sur le terrain, j'ai recruté moi-même des ambassadeurs étudiants et coordonné leur participation aux événements. Après chaque événement, j'envoyais une enquête de satisfaction pour mesurer l'impact et ajuster le suivant.",
        items: [
          "Journée d'intégration « SKALE WAR » au laser game",
          "Soirée loup-garou pour Halloween",
          "Erasmus Days",
          "Un flyer créé pour chaque événement",
          "Recrutement et coordination des ambassadeurs étudiants",
          "Enquête de satisfaction envoyée après chaque événement",
        ],
      },
      {
        label: "02 — LA COMMUNICATION",
        title: "Faire venir,",
        highlight: "puis faire revivre.",
        text: "Pour que chaque message soit vu par tous, j'ai créé une communauté WhatsApp réunissant toute la promotion, avec des sous-groupes dédiés aux ambassadeurs. Avant chaque événement, je mobilisais les élèves ; après, je le racontais en vidéo sur les réseaux sociaux.",
        items: [
          "Communauté WhatsApp de toute la promotion",
          "Sous-groupes dédiés aux ambassadeurs",
          "Vidéos réseaux sociaux pour chaque événement",
        ],
      },
      {
        label: "03 — LES CAMPAGNES",
        title: "Le bon message,",
        highlight: "à la bonne cible.",
        text: "Au-delà des événements, j'ai mené des campagnes SMS et e-mailing pour soutenir les inscriptions à l'école. Pour chaque envoi, je segmentais l'audience afin d'adresser un message adapté à chaque cible.",
        items: [
          "Relances « Il reste encore des places dans nos formations » pour stimuler les appels",
          "Invitations à s'inscrire aux journées portes ouvertes",
          "Segmentation des cibles à chaque envoi",
          "50 % de taux d'ouverture sur l'e-mailing",
        ],
      },
    ],
    images: img("skale"),
  },
  {
    slug: "souk-sonore",
    section: "projets",
    name: "Souk Sonore",
    subtitle: "Trois cultures, un voyage.",
    period: "2026",
    role: "Projet web fullstack · conception & développement",
    color: "orange",
    intro:
      "Le site d'un festival de musiques, de l'identité visuelle jusqu'au code. J'ai conçu la charte, maquetté chaque page sur Figma et modélisé la base de données (MCD, MLD, MPD). Puis place au développement fullstack : un front en React et TypeScript, une API REST Node.js / Express et un espace admin pour gérer les artistes.",
    missions: ["Charte graphique", "Maquettes Figma", "Flyer", "Base de données", "API REST", "Espace admin"],
    tools: [
      "Figma",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express",
      "API REST",
      "MySQL",
      "Docker",
    ],
    repo: "https://github.com/Domitch/souk-sonore-festival",
    images: img("souk-sonore"),
  },
  {
    slug: "shadee",
    section: "projets",
    name: "Shadee",
    subtitle: "Ton assistant makeup sur-mesure.",
    period: "2026",
    role: "Projet perso · web fullstack, de la conception au développement",
    personal: true,
    color: "pink",
    intro:
      "Mon projet perso : une application web fullstack qui aide chacune à trouver le maquillage fait pour elle selon sa carnation, son type de peau et son sous-ton. J'ai tout pris en main : moodboard, charte, maquettes responsive, modélisation de la base de données (MCD, MLD, MPD), puis développement du front en React et d'une API REST Node.js / Express, avec inscription et connexion sécurisées et un dashboard admin pour gérer le catalogue.",
    missions: ["Moodboard", "Charte graphique", "Maquettes desktop & mobile", "Base de données", "API REST", "Dashboard admin"],
    tools: [
      "Figma",
      "React",
      "TypeScript",
      "CSS Modules",
      "Vite",
      "Node.js",
      "Express",
      "API REST",
      "MySQL",
      "MongoDB",
      "Docker",
    ],
    repo: "https://github.com/bibidevv/Shadee",
    images: img("shadee"),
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
    images: img("team-reussite"),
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
    images: img("ime"),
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
    missions: ["Instagram", "Bannières clients", "Infographies clients", "Fiches de poste"],
    stats: [{ value: "+200", label: "abonné·es sur Instagram" }],
    images: img("annonces-medicales"),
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
    images: img("la-black-en-rose"),
  },

  /* ========== FREELANCE ========== */
  {
    slug: "douceurs-teranga",
    section: "freelance",
    name: "Douceurs Teranga",
    subtitle: "Food sénégalaise, de la cuisine familiale au buzz",
    period: "Freelance",
    role: "Identité visuelle, réseaux sociaux & stratégie de contenu",
    color: "yellow",
    intro:
      "Douceurs Teranga, c'est d'abord l'histoire d'une famille attachée à ses racines sénégalaises, qui voulait se lancer dans la vente de plats faits maison. J'ai pris le projet en main et je l'ai construit de A à Z : une identité visuelle forte et moderne, la création et l'animation des comptes Instagram et TikTok, puis des campagnes qui ont fait décoller la marque.",
    missions: [
      "Identité visuelle",
      "Refonte de charte",
      "Création des comptes Instagram & TikTok",
      "Community management",
      "Jeux concours",
      "Campagne Ramadan",
      "Menus & flyers",
      "Veille des tendances",
    ],
    stats: [
      { value: "+80K", label: "likes cumulés sur deux plateformes" },
      { value: "+600K", label: "vues cumulées sur deux plateformes" },
      { value: "518,9K", label: "vues sur le carrousel viral" },
    ],
    story: [
      {
        label: "01 — LE LANCEMENT",
        title: "Une marque",
        highlight: "construite de zéro.",
        text: "Tout part d'une envie familiale : partager la cuisine sénégalaise. J'ai imaginé l'univers visuel de la marque, créé ses comptes Instagram et TikTok et pris en main leur animation au quotidien. Puis, pour moderniser l'ensemble, j'ai repensé la charte : moins de polices, des visuels plus légers et plus lisibles.",
        items: [
          "Identité visuelle forte et moderne",
          "Création et gestion des comptes Instagram et TikTok",
          "Nouvelle charte, plus légère et plus lisible",
          "Menus et flyers de vente flash",
        ],
      },
      {
        label: "02 — LA CROISSANCE",
        title: "De fil en aiguille,",
        highlight: "ça a pris.",
        text: "Pour fédérer la communauté, j'ai lancé des jeux concours et une campagne de promotions pendant le Ramadan. Le succès sur les réseaux a même ouvert la porte à des commandes pour des événements, façon traiteur.",
        items: [
          "Jeux concours pour gagner des menus",
          "Campagne Ramadan : des menus tout au long du mois",
          "Commandes pour des événements, en mode traiteur",
        ],
      },
      {
        label: "03 — LE CARROUSEL VIRAL",
        title: "Saisir la trend",
        highlight: "au bon moment.",
        text: "Le post dont je suis la plus fière : un carrousel TikTok publié en rebondissant immédiatement sur la trend « Dangerously in Love ». Une boisson, un plat, une gourmandise : chaque slide fait écho aux paroles, et le post est devenu viral.",
        items: [
          "518,9K vues",
          "77,5K likes",
          "25,4K partages",
          "5 162 enregistrements",
          "651 commentaires",
          "Une réactivité immédiate sur la trend",
        ],
      },
    ],
    images: img("douceurs-teranga"),
  },
  {
    slug: "madoudinette",
    section: "freelance",
    name: "Madoudinette",
    subtitle: "Petits pots bio et halal pour bébé",
    period: "Depuis août 2026",
    role: "Stratégie de communication, acquisition & création de contenu",
    color: "pink",
    intro:
      "Madoudinette, c'est la première marque française de petits pots pour bébé bio et certifiés halal AVS, dès 6 mois. Des recettes inspirées des saveurs africaines et du monde, imaginées par une maman de cinq enfants devenue entrepreneuse. Mon rôle : construire sa stratégie de communication, mener ses campagnes d'acquisition et créer le contenu qui fait grandir la notoriété de la marque.",
    missions: [
      "Stratégie de communication",
      "Campagnes d'acquisition",
      "Calendrier éditorial",
      "Fiches tournage",
      "Scripts",
      "Tournage",
      "Montage",
      "Idées de contenus",
      "LinkedIn",
    ],
    stats: [
      { value: "15K €", label: "levés en crowdfunding, pour un objectif de 10K €" },
      { value: "710", label: "contributeur·rices à la campagne" },
      { value: "+20K", label: "likes cumulés sur les 20 vidéos de la campagne" },
      { value: "50K", label: "vues cumulées pendant la campagne" },
      { value: "30 %", label: "de taux d'engagement (commentaires et partages)" },
      { value: "+5K", label: "abonné·es gagnés depuis août" },
    ],
    story: [
      {
        label: "01 — LA CAMPAGNE",
        title: "Une campagne d'acquisition",
        highlight: "qui dépasse son objectif.",
        text: "Pour sa campagne de crowdfunding sur Ulule, j'ai construit la stratégie et pris en main tout le contenu : 20 vidéos pensées pour attirer de nouveaux soutiens, raconter la marque et donner envie de passer à l'action. Résultat : 710 contributeur·rices et 15K € levés, soit 150 % de l'objectif.",
        items: [
          "Stratégie de la campagne d'acquisition",
          "Calendrier éditorial",
          "Fiches tournage",
          "Écriture des scripts",
          "Prise de vues",
          "Montage",
        ],
      },
      {
        label: "02 — DEPUIS",
        title: "Faire grandir la marque,",
        highlight: "vidéo après vidéo.",
        text: "Depuis, je pilote la stratégie de communication de ses réseaux et j'en crée le contenu. Je propose les thèmes, les formats et les campagnes, avec un cap clair : faire connaître Madoudinette et attirer de nouvelles familles.",
        items: [
          "Stratégie de communication et ligne éditoriale",
          "Recettes du monde adaptées à bébé",
          "Vidéos à thème sur les aliments que bébé peut manger",
          "Coulisses de la marque et de l'aventure entrepreneuriale",
          "Vlogs événementiels",
          "Posts LinkedIn",
        ],
      },
    ],
    images: img("madoudinette"),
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
    images: img("mariage"),
  },
  {
    slug: "casa-di-milia",
    section: "freelance",
    name: "Casa di Milia",
    role: "Prochainement",
    color: "pink",
    upcoming: true,
    images: [],
  },
];

export const getProject = (section, slug) =>
  projects.find(
    (project) => project.section === section && project.slug === slug && !project.upcoming,
  );

/* Projets d'une section (les projets « prochainement » n'ont pas encore de page) */
export const getProjectsBySection = (section, { withUpcoming = false } = {}) =>
  projects.filter(
    (project) => project.section === section && (withUpcoming || !project.upcoming),
  );

export default projects;
