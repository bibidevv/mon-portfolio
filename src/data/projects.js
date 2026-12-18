/*
  Toutes mes réalisations.
  - section : "experiences", "projets" ou "freelance" (définit l'adresse de la page)
  - images : fichiers rangés dans public/projets/<slug>/, listés dans gallery.json
  - un projet sans images affiche un bloc « visuels à venir »
  - en : les textes en anglais qui remplacent le français sur /en
    (les légendes anglaises des images sont dans captions.en.json)
*/

import gallery from "./gallery.json";
import captionsEn from "./captions.en.json";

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
    en: {
      role: "Communications & Events Officer",
      intro:
        "At SKALE Antony, I led communications and events aimed at students, with two goals: raising the school's profile and bringing campus life to life by getting students involved. Events organised from start to finish on my own, from flyers to social media videos, a WhatsApp community for the whole year group, and segmented SMS and email campaigns that also supported enrolments.",
      missions: ["Communications", "Event planning", "Flyer design", "Social media videos", "WhatsApp community", "Ambassador programme", "SMS campaigns", "Email marketing", "Audience segmentation"],
      stats: [
        { value: "70%", label: "average attendance rate at events" },
        { value: "80%", label: "student satisfaction, based on a survey" },
        { value: "50%", label: "open rate on email campaigns" },
      ],
      story: [
        {
          label: "01 — THE EVENTS",
          title: "Events designed",
          highlight: "end to end, on my own.",
          text: "I handled the organisation of every event on my own, from the first idea to the big day, and designed every flyer to make students want to come. To have support on the ground, I recruited student ambassadors myself and coordinated their involvement in events. After each event, I sent out a satisfaction survey to measure the impact and fine-tune the next one.",
          items: [
            "“SKALE WAR” integration day at a laser tag arena",
            "Werewolf game night for Halloween",
            "Erasmus Days",
            "A flyer designed for every event",
            "Recruiting and coordinating student ambassadors",
            "Satisfaction survey sent after every event",
          ],
        },
        {
          label: "02 — THE COMMUNICATION",
          title: "Bring them in,",
          highlight: "then relive it.",
          text: "To make sure every message reached everyone, I created a WhatsApp community bringing together the whole year group, with dedicated subgroups for ambassadors. Before each event, I rallied the students; afterwards, I told its story on video on social media.",
          items: [
            "WhatsApp community for the whole year group",
            "Dedicated subgroups for ambassadors",
            "Social media videos for every event",
          ],
        },
        {
          label: "03 — THE CAMPAIGNS",
          title: "The right message,",
          highlight: "to the right audience.",
          text: "Beyond events, I ran SMS and email campaigns to support enrolments at the school. For every send, I segmented the audience to deliver a message tailored to each target group.",
          items: [
            "“There are still places left in our programmes” follow-ups to drive calls",
            "Invitations to sign up for open days",
            "Audience segmentation for every send",
            "50% open rate on email",
          ],
        },
      ],
    },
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
    en: {
      subtitle: "Three cultures, one journey.",
      role: "Full-stack web project · design & development",
      intro:
        "The website for a music festival, from visual identity all the way to code. I designed the brand guidelines, mocked up every page in Figma and modelled the database (conceptual, logical and physical data models). Then came full-stack development: a React and TypeScript front end, a Node.js / Express REST API and an admin area to manage the artists.",
      missions: ["Brand guidelines", "Figma mockups", "Flyer", "Database", "REST API", "Admin area"],
    },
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
    en: {
      subtitle: "Your personal makeup assistant.",
      role: "Personal project · full-stack web, from design to development",
      intro:
        "My personal project: a full-stack web app that helps everyone find the right makeup for their skin tone, skin type and undertone. I handled everything: moodboard, brand guidelines, responsive mockups, database modelling (conceptual, logical and physical data models), then development of the React front end and a Node.js / Express REST API, with secure sign-up and login and an admin dashboard to manage the catalogue.",
      missions: ["Moodboard", "Brand guidelines", "Desktop & mobile mockups", "Database", "REST API", "Admin dashboard"],
    },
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
    en: {
      subtitle: "Elite athlete entrepreneurs",
      role: "Head of Communications",
      intro:
        "In charge of the programme's communications: I reworked its key materials to make them clearer, shorter and more impactful.",
      missions: ["Brochure", "Website", "Newsletter"],
      stats: [
        { value: "4 p.", label: "instead of 19 for the new brochure" },
        { value: "60%", label: "average newsletter open rate" },
      ],
    },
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
    en: {
      subtitle: "Mentoring for growth",
      role: "Communications, Marketing & Events Officer",
      intro:
        "A 360° role: visual identity, events, newsletter, LinkedIn and website. The goal: a consistent image and a more engaged community.",
      missions: ["Brand guidelines", "Events", "Newsletter", "LinkedIn", "Website"],
      stats: [
        { value: "46.9%", label: "average newsletter open rate" },
        { value: "+15%", label: "LinkedIn followers" },
      ],
    },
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
    en: {
      subtitle: "Job ads for healthcare professionals",
      role: "Communications & E-business Development Officer",
      intro:
        "Between social content and client materials: I grew the brand's presence on Instagram and designed custom visuals for its advertisers.",
      missions: ["Instagram", "Client banners", "Client infographics", "Job descriptions"],
      stats: [{ value: "+200", label: "Instagram followers" }],
    },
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
    en: {
      period: "Jul. — Dec. 2021",
      role: "Assistant Community Management & Copywriting Manager",
      intro:
        "My first experience in communications: creating and writing Instagram posts to bring the account's editorial line to life.",
      missions: ["Community management", "Copywriting", "Instagram"],
    },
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
          "Veille des tendances TikTok",
          "Une réactivité immédiate sur la trend",
          "Un post devenu viral",
        ],
      },
    ],
    en: {
      subtitle: "Senegalese food, from family kitchen to viral buzz",
      role: "Visual identity, social media & content strategy",
      intro:
        "Douceurs Teranga started as the story of a family deeply attached to its Senegalese roots, who wanted to start selling home-cooked dishes. I took the project in hand and built it from the ground up: a strong, modern visual identity, setting up and running the Instagram and TikTok accounts, then campaigns that made the brand take off.",
      missions: [
        "Visual identity",
        "Brand refresh",
        "Instagram & TikTok account setup",
        "Community management",
        "Giveaways",
        "Ramadan campaign",
        "Menus & flyers",
        "Trend watching",
      ],
      stats: [
        { value: "+80K", label: "combined likes across two platforms" },
        { value: "+600K", label: "combined views across two platforms" },
      ],
      story: [
        {
          label: "01 — THE LAUNCH",
          title: "A brand",
          highlight: "built from scratch.",
          text: "It all started with a family's wish to share Senegalese cuisine. I imagined the brand's visual universe, set up its Instagram and TikTok accounts and ran them day to day. Then, to modernise everything, I reworked the brand guidelines: fewer fonts, lighter and more readable visuals.",
          items: [
            "A strong, modern visual identity",
            "Setting up and managing the Instagram and TikTok accounts",
            "New brand guidelines, lighter and more readable",
            "Menus and flash sale flyers",
          ],
        },
        {
          label: "02 — THE GROWTH",
          title: "Little by little,",
          highlight: "it took off.",
          text: "To bring the community together, I launched giveaways and a promotional campaign during Ramadan. The success on social media even opened the door to catering orders for events.",
          items: [
            "Giveaways to win meals",
            "Ramadan campaign: meal deals all month long",
            "Catering orders for events",
          ],
        },
        {
          label: "03 — THE VIRAL CAROUSEL",
          title: "Catching the trend",
          highlight: "at the right moment.",
          text: "The post I'm proudest of: a TikTok carousel posted by jumping straight onto the “Dangerously in Love” trend. A drink, a dish, a sweet treat: each slide echoes the lyrics, and the post went viral.",
          items: [
            "TikTok trend watching",
            "Jumping on the trend instantly",
            "A post that went viral",
          ],
        },
      ],
    },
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
    en: {
      subtitle: "Organic, halal baby food",
      period: "Since August 2026",
      role: "Communication strategy, acquisition & content creation",
      intro:
        "Madoudinette is the first French brand of organic, AVS-certified halal baby food, from 6 months. Recipes inspired by African and world flavours, created by a mother of five turned entrepreneur. My role: building its communication strategy, running its acquisition campaigns and creating the content that grows the brand's awareness.",
      missions: [
        "Communication strategy",
        "Acquisition campaigns",
        "Editorial calendar",
        "Shot lists",
        "Scripts",
        "Filming",
        "Editing",
        "Content ideas",
        "LinkedIn",
      ],
      stats: [
        { value: "€15K", label: "raised through crowdfunding, against a €10K goal" },
        { value: "710", label: "backers of the campaign" },
        { value: "+20K", label: "combined likes on the campaign's 20 videos" },
        { value: "50K", label: "combined views during the campaign" },
        { value: "30%", label: "engagement rate (comments and shares)" },
        { value: "+5K", label: "followers gained since August" },
      ],
      story: [
        {
          label: "01 — THE CAMPAIGN",
          title: "An acquisition campaign",
          highlight: "that beat its goal.",
          text: "For its crowdfunding campaign on Ulule, I built the strategy and took charge of all the content: 20 videos designed to attract new backers, tell the brand's story and make people want to take action. The result: 710 backers and €15K raised, 150% of the goal.",
          items: [
            "Acquisition campaign strategy",
            "Editorial calendar",
            "Shot lists",
            "Scriptwriting",
            "Filming",
            "Editing",
          ],
        },
        {
          label: "02 — SINCE THEN",
          title: "Growing the brand,",
          highlight: "one video at a time.",
          text: "Since then, I've been leading the communication strategy for its social media and creating its content. I suggest the themes, formats and campaigns, with one clear goal: making Madoudinette known and reaching new families.",
          items: [
            "Communication strategy and editorial line",
            "World recipes adapted for babies",
            "Themed videos on foods babies can eat",
            "Behind the scenes of the brand and the entrepreneurial journey",
            "Event vlogs",
            "LinkedIn posts",
          ],
        },
      ],
    },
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
    en: {
      name: "Wedding · Stationery",
      subtitle: "Wax prints, elegance and conviviality",
      role: "Art direction & event stationery",
      intro:
        "All the stationery for a wedding, designed as a single universe: posters, menus, labels and activities to keep the party going from cocktails to dessert.",
      missions: ["Posters", "Menus", "Labels", "Activities"],
    },
    images: img("mariage"),
  },
  {
    slug: "casa-di-milia",
    section: "freelance",
    name: "Casa di Milia",
    role: "Prochainement",
    color: "pink",
    upcoming: true,
    en: {
      role: "Coming soon",
    },
    images: [],
  },
];

/* Le projet dans la langue demandée */
const localize = (project, lang) => {
  if (lang !== "en") return project;
  const { en = {}, ...base } = project;
  return {
    ...base,
    ...en,
    images: base.images.map((image) => ({
      ...image,
      caption: captionsEn[image.src] ?? image.caption,
    })),
  };
};

export const getProject = (section, slug, lang = "fr") => {
  const project = projects.find(
    (item) => item.section === section && item.slug === slug && !item.upcoming,
  );
  return project && localize(project, lang);
};

/* Projets d'une section (les projets « prochainement » n'ont pas encore de page) */
export const getProjectsBySection = (section, { withUpcoming = false, lang = "fr" } = {}) =>
  projects
    .filter((project) => project.section === section && (withUpcoming || !project.upcoming))
    .map((project) => localize(project, lang));

export default projects;
