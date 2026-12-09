/**
 * TOUT LE TEXTE DU SITE EST ICI.
 * Modifiez ce fichier pour changer une phrase, ajouter un projet, une compétence ou un voyage :
 * le site se met à jour tout seul (npm run dev).
 */
import imgEcommerce from '../assets/images/projects/ecommerce-maison-rose.webp';
import imgEcommerceSmall from '../assets/images/projects/ecommerce-maison-rose-800.webp';
import imgArbresAlgebriques from '../assets/images/projects/arbres-algebriques-schema-relationnel.webp';
import imgArbresAlgebriquesSmall from '../assets/images/projects/arbres-algebriques-schema-relationnel-800.webp';
import imgBomberman from '../assets/images/projects/bomberman.webp';
import imgBaseDeDonnees from '../assets/images/projects/base-de-donnees-windesign.webp';
import imgPortfolio from '../assets/images/projects/portfolio-accueil.webp';
import imgPortfolioSmall from '../assets/images/projects/portfolio-accueil-800.webp';
import type { TechLogoName } from '../components/TechLogo';

export const person = {
  firstName: 'Kiliane',
  lastName: 'Kafe',
  title: 'Stagiaire développeur',
  status: 'Étudiant en 3e année de BUT Informatique',
  school: 'IUT de Blagnac',
  location: 'Toulouse, Beauzelle',
  email: 'k.kiliane976@gmail.com',
  github: 'https://github.com/kkafe',
  linkedin: 'https://www.linkedin.com/in/kiliane-kafe/',
  // Fichier placé dans public/cv/
  cv: 'cv/CV-Kiliane-Kafe.pdf',
};

export const nav = [
  { id: 'profil', label: 'Profil' },
  { id: 'experience', label: 'Expérience' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'formation', label: 'Formation' },
  { id: 'loisirs', label: 'Loisirs' },
  { id: 'contact', label: 'Contact' },
];

// Le paragraphe d'accroche de l'accueil
export const intro =
  "Étudiant en troisième année de BUT Informatique à l’IUT de Blagnac, je conçois et développe des applications web et des bases de données, de l’analyse des besoins jusqu’à la mise en œuvre.";

export const about = {
  paragraphs: [
    "Mon approche part toujours du besoin des utilisateurs. Je mène des entretiens pour recueillir leurs attentes, je conçois la solution en équipe, puis je la développe, de l’interface web jusqu’à la base de données.",
    "Dans le cadre de ma formation, j’ai également réalisé des projets qui m’ont permis d’explorer d’autres domaines, notamment un jeu de type Bomberman avec le moteur Godot et la conception d’une base de données.",
  ],
  facts: [
    { label: 'Formation', value: 'BUT Informatique', detail: 'IUT de Blagnac, 2024–2027' },
    { label: 'Baccalauréat', value: 'Mention Bien', detail: 'Mathématiques, physique-chimie' },
    { label: 'Langues', value: 'Français, anglais' },
    { label: 'Localisation', value: 'Toulouse, Beauzelle' },
  ] as { label: string; value: string; detail?: string }[],
};

/* ---------- Expérience professionnelle ---------- */
// id : ancre du lien depuis les compétences (#experience-…)
export type Job = { id: string; role: string; company: string; type: string; points: string[]; tech?: TechLogoName[] };

export const experiences: Job[] = [
  {
    id: 'experience-portail-rh',
    role: 'Développeur web',
    company: 'Assemblée départementale de Mayotte',
    type: 'Stage',
    tech: ['PHP', 'SQL', 'Git'],
    points: [
      "Développement d’un portail web interne de gestion des ressources humaines regroupant une FAQ RH, les actualités RH et un système de tickets d’assistance.",
      'Analyse des besoins des utilisateurs et gestion de la base de données.',
      'Organisation du travail en méthode agile.',
    ],
  },
  {
    id: 'experience-sogea',
    role: 'Assistant informatique',
    company: 'Sogéa',
    type: "Emploi d’été",
    points: [
      "Mise à jour de l’inventaire du matériel et des logiciels informatiques.",
      "Développement de compétences en organisation, en autonomie et en travail d’équipe.",
    ],
  },
];

/* ---------- Projets ----------
 * tech : logos affichés sur la carte (noms de la liste TechLogoName dans components/TechLogo.tsx)
 * link : facultatif, par exemple le dépôt GitHub du projet
 * Les compétences affichées sur la carte sont déduites automatiquement des preuves listées dans « competences » plus bas.
 * image : capture d'écran du projet (dossier assets/images/projects), affichée dans le carrousel et agrandie au clic
 * imageSet : facultatif, versions de la capture et leur largeur (une petite version pour les écrans ordinaires)
 * imageAlt : description de la capture pour les lecteurs d'écran
 * pixelArt : true pour une image en pixels (jeu), agrandie sans flou
 */
export type Project = {
  id: string;
  category: string;
  title: string;
  context?: string;
  description: string;
  highlights?: string[];
  tech?: TechLogoName[];
  link?: { label: string; href: string };
  image?: string;
  imageSet?: string;
  imageAlt?: string;
  pixelArt?: boolean;
};

export const projects: Project[] = [
  {
    id: 'projet-ecommerce',
    category: 'Application web',
    title: 'Site e-commerce',
    context: 'Projet en équipe de cinq, pour un client',
    description:
      'Maison Rose, une boutique de mode en ligne : catalogue par catégories, recherche, panier, commandes, compte client, avis, favoris, programme de fidélité, factures PDF et espace administrateur.',
    highlights: [
      'Mon rôle : Scrum Master au premier sprint, puis développeur',
      'Conception de la base de données MySQL : diagramme de classes, schéma relationnel de 18 tables, triggers et procédures stockées',
      'Charte graphique, diagramme d’états et schéma d’enchaînement des pages',
      'Méthode Scrum en trois sprints : user stories, revues avec le client, comptes rendus et cahier de recettes',
      'Site en PHP avec requêtes préparées, mis en ligne avec sa base de données',
    ],
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'SQL', 'MySQL', 'Git'],
    image: imgEcommerce,
    imageSet: `${imgEcommerceSmall} 800w, ${imgEcommerce} 1179w`,
    imageAlt: 'Page d’accueil du site e-commerce Maison Rose : collection Prestige et bouton « Voir la boutique »',
  },
  {
    id: 'projet-arbres-algebriques',
    category: 'Application web',
    title: "Implémentation d’un besoin client",
    context: 'Projet en équipe de cinq, pour un enseignant client, en cours',
    description:
      "Application web pour enseigner l’algèbre relationnelle aux étudiants de première année d’informatique : saisie d’un schéma relationnel, construction d’arbres et d’expressions algébriques, conversion en SQL et optimisation des requêtes.",
    highlights: [
      'Mon rôle : lier le schéma relationnel à l’arbre et à l’expression, pour vérifier les requêtes',
      'Besoins recueillis auprès du client et traduits en user stories',
      'Méthode Scrum : sprints, backlog, comptes rendus et cahier de recettes',
      'Base de données MariaDB : schémas relationnels, clés primaires et étrangères, requêtes sauvegardées',
      'Algèbre relationnelle et conversion des requêtes en SQL',
      'Interface React et React Flow, serveur Django en Python, le tout sous Docker',
    ],
    tech: ['React', 'JavaScript', 'Python', 'Django', 'SQL', 'MariaDB', 'Docker', 'Git'],
    image: imgArbresAlgebriques,
    imageSet: `${imgArbresAlgebriquesSmall} 800w, ${imgArbresAlgebriques} 1600w`,
    imageAlt: 'Outil de modélisation : définition des tables à gauche et aperçu du schéma relationnel à droite',
  },
  {
    id: 'projet-bomberman',
    category: 'Jeu vidéo',
    title: 'Bomberman',
    context: 'Projet de formation',
    description: 'Conception et développement d’un jeu vidéo de type Bomberman avec le moteur de jeu Godot.',
    tech: ['Godot'],
    image: imgBomberman,
    imageAlt: 'Partie de Bomberman : labyrinthe de murs de pierre et de briques sur de l’herbe',
    pixelArt: true,
  },
  {
    id: 'projet-base-de-donnees',
    category: 'Base de données',
    title: "Exploitation d’une base de données",
    context: 'Projet de formation',
    description: "Conception et exploitation d’une base de données pour la gestion commerciale d’une entreprise.",
    highlights: [
      'Modélisation du schéma conceptuel avec WinDesign',
      'Clients, commandes, articles, catégories et tarifs',
    ],
    tech: ['SQL'],
    image: imgBaseDeDonnees,
    imageAlt: 'Modèle conceptuel réalisé avec WinDesign : client, commande, article, catégorie, contact et liste de prix',
  },
  {
    id: 'projet-portfolio',
    category: 'Site web',
    title: 'Ce portfolio',
    context: 'Projet personnel',
    description:
      'Le site que vous visitez : conçu et développé de A à Z pour présenter mon parcours, mes projets et mes compétences, avec un design revu et vérifié par une relecture de design.',
    highlights: [
      'Interface en React et TypeScript, styles avec Tailwind CSS',
      'Liens dans les deux sens entre chaque projet et les compétences qu’il prouve',
      'Chargement à la demande et animations allégées : note de performance de 97/100 sur téléphone',
      'Mis en ligne automatiquement sur GitHub Pages à chaque modification du code',
    ],
    tech: ['React', 'TypeScript', 'CSS', 'Git', 'Vibe coding'],
    image: imgPortfolio,
    imageSet: `${imgPortfolioSmall} 800w, ${imgPortfolio} 1440w`,
    imageAlt: 'Page d’accueil du portfolio : nom, intitulé « Stagiaire développeur », boutons et photo de profil',
  },
];

/* ---------- Formation et engagement : du plus récent au plus ancien ---------- */
export type Step = { years: string; title: string; place: string; text?: string; current?: boolean };

export const education: Step[] = [
  { years: '2024 – 2027', title: 'BUT Informatique', place: 'IUT de Blagnac', text: 'Troisième année en cours.', current: true },
  { years: '2024', title: 'Baccalauréat, mention Bien', place: 'Spécialités mathématiques et physique-chimie' },
  { years: '2022 – 2024', title: 'Conseil Municipal des Jeunes', place: 'Mamoudzou, Mayotte', text: 'Engagement citoyen en politique locale.' },
];

/* ---------- Compétences ---------- */
// Les outils avec un logo (voir components/TechLogo.tsx pour la liste des logos disponibles)
export const toolGroups: { title: string; items: TechLogoName[] }[] = [
  { title: 'Langages', items: ['Java', 'Python', 'C++', 'TypeScript'] },
  { title: 'Développement web', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'React', 'Vue', 'Angular', 'Symfony', 'Django'] },
  { title: 'Bases de données', items: ['SQL', 'PL/SQL', 'Cypher', 'MariaDB'] },
  { title: 'Outils', items: ['Git', 'Docker', 'Oracle', 'MySQL', 'Neo4j', 'Godot', 'Vibe coding'] },
];

// Les compétences sans logo
export const otherSkills = [
  { title: 'Méthodes', items: ['Gestion de projet', 'Méthode Scrum', 'Analyse des besoins', 'Travail en équipe'] },
  { title: 'Savoir-être', items: ['Communication', "Capacité d’adaptation", 'Autonomie'] },
  { title: 'Autres', items: ['Algèbre relationnelle', 'Économie', 'Français', 'Anglais'] },
];

/* ---------- Voyages ----------
 * lat / lon : position du point sur le globe (latitude, longitude en degrés).
 */
export type Trip = { name: string; region: string; lat: number; lon: number; photo?: string };

export const travels: Trip[] = [
  { name: 'Sénégal', region: 'Afrique de l’Ouest', lat: 14.5, lon: -14.5 },
  { name: 'Mayotte', region: 'Océan Indien', lat: -12.8, lon: 45.15 },
  { name: 'Comores', region: 'Océan Indien', lat: -11.7, lon: 43.3 },
  { name: 'Maurice', region: 'Océan Indien', lat: -20.25, lon: 57.55 },
  { name: 'La Réunion', region: 'Océan Indien', lat: -21.1, lon: 55.5 },
  { name: 'France', region: 'Europe', lat: 46.6, lon: 2.4 },
  { name: 'Belgique', region: 'Europe', lat: 50.6, lon: 4.7 },
  { name: 'Espagne', region: 'Europe', lat: 40.2, lon: -3.6 },
];

export const homes: Trip[] = [
  { name: 'Toulouse', region: 'Europe', lat: 43.6, lon: 1.44 },
];

export const contact = {
  sentence: 'Pour une opportunité de stage, un projet ou une question, n’hésitez pas à me contacter.',
};

/* ---------- Compétences ----------
 * Six compétences présentées avec mes mots : ce que je sais faire, comment j'ai progressé, et les preuves.
 * proofs : liens vers un projet (#projet-…), une expérience (#experience-…) ou une page externe.
 */
export type CompetenceId = 'developper' | 'optimiser' | 'administrer' | 'donnees' | 'projet' | 'equipe';
export type Proof = { label: string; href: string; comment: string };
export type Competence = {
  id: CompetenceId;
  verb: string;
  title: string;
  text: string;
  before: string;
  now: string;
  proofs: Proof[];
  note?: string;
};

export const competences: Competence[] = [
  {
    id: 'developper',
    verb: 'Développer',
    title: 'Concevoir et coder des applications',
    text: 'Transformer un besoin en une application web ou un logiciel qui fonctionne.',
    before: 'De petits programmes pour apprendre les bases de la programmation.',
    now: 'Des applications web complètes, de l’interface à la base de données, utilisées par de vrais utilisateurs.',
    proofs: [
      { label: 'Portail RH (stage)', href: '#experience-portail-rh', comment: 'Portail interne utilisé par les agents de l’Assemblée départementale.' },
      { label: 'Site e-commerce', href: '#projet-ecommerce', comment: 'Boutique en ligne complète en PHP : catalogue, panier, commandes et espace administrateur.' },
      { label: 'Implémentation d’un besoin client', href: '#projet-arbres-algebriques', comment: 'Application web en React, avec un serveur Django, pour un enseignant.' },
      { label: 'Bomberman', href: '#projet-bomberman', comment: 'Un jeu vidéo complet, réalisé avec le moteur Godot.' },
    ],
  },
  {
    id: 'optimiser',
    verb: 'Optimiser',
    title: 'Rendre un programme rapide et fiable',
    text: 'Choisir les bons algorithmes et repérer ce qui ralentit un programme.',
    before: 'Des programmes qui fonctionnaient, sans me soucier de leur rapidité.',
    now: 'Je mesure ce qui ralentit une application et je le corrige.',
    proofs: [
      { label: 'Ce portfolio', href: '#projet-portfolio', comment: 'Chargement à la demande et animations allégées : une note de performance de 97/100 sur téléphone.' },
    ],
  },
  {
    id: 'administrer',
    verb: 'Administrer',
    title: 'Installer et maintenir un parc informatique',
    text: 'Installer, configurer et suivre le matériel, les logiciels et les mises en ligne.',
    before: 'Une découverte en cours : systèmes d’exploitation, réseaux et ligne de commande.',
    now: 'Une première expérience en entreprise, et la mise en ligne automatique de mes projets.',
    proofs: [
      { label: 'Sogéa', href: '#experience-sogea', comment: 'Mise à jour de l’inventaire du matériel et des logiciels.' },
      { label: 'Ce portfolio', href: '#projet-portfolio', comment: 'Mis en ligne automatiquement à chaque modification du code.' },
    ],
  },
  {
    id: 'donnees',
    verb: 'Gérer',
    title: 'Concevoir et exploiter des bases de données',
    text: 'Organiser les données, écrire les requêtes et garder les informations fiables.',
    before: 'Des requêtes SQL simples sur des bases déjà prêtes.',
    now: 'Je conçois une base complète, du schéma aux requêtes, en SQL comme avec Neo4j.',
    proofs: [
      { label: 'Portail RH (stage)', href: '#experience-portail-rh', comment: 'Base de données des tickets, de la FAQ et des actualités.' },
      { label: 'Site e-commerce', href: '#projet-ecommerce', comment: 'Base MySQL de 18 tables, avec triggers et procédures stockées (fidélité, stock).' },
      { label: 'Exploitation d’une base de données', href: '#projet-base-de-donnees', comment: 'Modèle conceptuel conçu avec WinDesign.' },
      { label: 'Implémentation d’un besoin client', href: '#projet-arbres-algebriques', comment: 'Base MariaDB des schémas relationnels (clés primaires et étrangères) et des requêtes, algèbre relationnelle et SQL.' },
    ],
  },
  {
    id: 'projet',
    verb: 'Conduire',
    title: 'Mener un projet, du besoin à la livraison',
    text: 'Comprendre ce que veut le client, organiser le travail, puis livrer.',
    before: 'Suivre un sujet déjà défini par les enseignants.',
    now: 'Je recueille moi-même les besoins en entretien et je les transforme en solution.',
    proofs: [
      { label: 'Implémentation d’un besoin client', href: '#projet-arbres-algebriques', comment: 'Besoins de l’enseignant client traduits en user stories et menés en sprints.' },
      { label: 'Portail RH (stage)', href: '#experience-portail-rh', comment: 'Analyse des besoins des utilisateurs du service RH.' },
      { label: 'Site e-commerce', href: '#projet-ecommerce', comment: 'Scrum Master au premier sprint : user stories, revues avec le client et comptes rendus.' },
    ],
  },
  {
    id: 'equipe',
    verb: 'Collaborer',
    title: 'Travailler en équipe et avec des clients',
    text: 'Se répartir le travail, communiquer et s’adapter aux autres.',
    before: 'Des travaux de groupe entre étudiants.',
    now: 'Des projets en équipe pour de vrais clients, et le travail au sein d’une entreprise.',
    proofs: [
      { label: 'Site e-commerce', href: '#projet-ecommerce', comment: 'Équipe de cinq, trois sprints en méthode Scrum, charte graphique conçue à plusieurs.' },
      { label: 'Implémentation d’un besoin client', href: '#projet-arbres-algebriques', comment: 'Équipe de cinq en méthode Scrum, avec un Scrum Master et un Product Owner.' },
      { label: 'Sogéa', href: '#experience-sogea', comment: 'Travail en équipe et en autonomie.' },
    ],
  },
];

// Loisirs : jeux vidéo et musique préférés.
// « image » : l'affiche ou la pochette (dossiers assets/images/games et assets/images/music). Sans image, un dégradé avec les deux « colors » la remplace.
import codImg from '../assets/images/games/call-of-duty.webp';
import gtaImg from '../assets/images/games/gta-6.webp';
import rocketImg from '../assets/images/games/rocket-league.webp';
import fortniteImg from '../assets/images/games/fortnite.webp';
import xxxImg from '../assets/images/music/before-i-close-my-eyes-xxxtentacion.webp';
import hamzaImg from '../assets/images/music/life-hamza.webp';
import werenoiImg from '../assets/images/music/jamal-werenoi.webp';
import fcImg from '../assets/images/games/fc-27.webp';

export type Game = { title: string; genre: string; studio: string; image?: string; colors: [string, string] };
export type Song = { title: string; artist: string; style: string; image?: string; colors: [string, string] };

export const hobbies = {
  games: {
    list: [
      { title: 'Fortnite', genre: 'Battle royale', studio: 'Epic Games', image: fortniteImg, colors: ['#7b3fe4', '#29b6f6'] },
      { title: 'Rocket League', genre: 'Football en voiture', studio: 'Psyonix', image: rocketImg, colors: ['#1565c0', '#ff7a18'] },
      { title: 'GTA VI', genre: 'Monde ouvert', studio: 'Rockstar Games', image: gtaImg, colors: ['#2e7d32', '#f9a825'] },
      { title: 'Call of Duty: Warzone', genre: 'Battle royale', studio: 'Activision', image: codImg, colors: ['#263238', '#8d6e63'] },
      { title: 'EA Sports FC 27', genre: 'Football', studio: 'EA Sports', image: fcImg, colors: ['#00796b', '#7cb342'] },
    ] satisfies Game[],
  },
  music: {
    list: [
      { title: 'Life', artist: 'Hamza', style: 'Rappeur belge', image: hamzaImg, colors: ['#3949ab', '#ec407a'] },
      { title: 'Jamal', artist: 'Werenoi', style: 'Rappeur français', image: werenoiImg, colors: ['#bf360c', '#ffb300'] },
      { title: 'Before I Close My Eyes', artist: 'XXXTentacion', style: 'Rappeur américain', image: xxxImg, colors: ['#212121', '#78909c'] },
    ] satisfies Song[],
  },
};

/** Compétences qui citent un projet ou une expérience comme preuve (liens dans les deux sens). */
export const competencesFor = (anchorId: string) => competences.filter((c) => c.proofs.some((p) => p.href === `#${anchorId}`));
