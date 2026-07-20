// src/lib/templates.ts
// Source unique : designs par défaut + métadonnées vitrine + CV d'exemple.
import type { CvData, Design } from "../types/cv";

export type TemplateId =
  | "creatif"
  | "moderne"
  | "classique"
  | "avantgarde"
  | "elegant"
  | "noir"
  | "dev"
  | "patissier"
  | "demandeur"
  | "sepia"
  | "editorial"
  | "soda";

// ─── DESIGNS PAR DÉFAUT (injectés au choix d'un template) ───
export const TEMPLATE_DESIGNS: Record<TemplateId, Design> = {
  creatif: {
    colors: {
      primary: "#ffffff",
      secondary: "#18181b",
      background: "#2a2c30",
      text: "#d4d4d8",
    },
    typography: {
      headingFont: "font-serif",
      bodyFont: "font-sans",
      h1Size: 34,
      h2Size: 16,
      pSize: 9,
    },
    spacing: { sectionGap: 28, itemGap: 16 },
    layout: { leftColWidth: 33, skillsStyle: "barres", showPhoto: true },
  },
  moderne: {
    colors: {
      primary: "#f0a500",
      secondary: "#2d2d2d",
      background: "#ffffff",
      text: "#2d2d2d",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 26,
      h2Size: 14,
      pSize: 9,
    },
    spacing: { sectionGap: 24, itemGap: 16 },
    layout: { leftColWidth: 28, skillsStyle: "barres", showPhoto: true },
  },
  classique: {
    colors: {
      primary: "#111111",
      secondary: "#e9f8f9",
      background: "#ffffff",
      text: "#555555",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 38,
      h2Size: 18,
      pSize: 9,
    },
    spacing: { sectionGap: 24, itemGap: 16 },
    layout: { leftColWidth: 52, skillsStyle: "barres", showPhoto: true },
  },
  avantgarde: {
    colors: {
      primary: "#f5b81d",
      secondary: "#5f5f5f",
      background: "#ffffff",
      text: "#404040",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 38,
      h2Size: 16,
      pSize: 9,
    },
    spacing: { sectionGap: 32, itemGap: 16 },
    layout: { leftColWidth: 48, skillsStyle: "points", showPhoto: true },
  },
  elegant: {
    colors: {
      primary: "#c19b76",
      secondary: "#2b3147",
      background: "#f4f0ea",
      text: "#3f3f46",
    },
    typography: {
      headingFont: "font-serif",
      bodyFont: "font-sans",
      h1Size: 42,
      h2Size: 18,
      pSize: 8.5,
    },
    spacing: { sectionGap: 32, itemGap: 24 },
    layout: { leftColWidth: 55, skillsStyle: "barres", showPhoto: true },
  },
  noir: {
    colors: {
      primary: "#2f6bff", // bleu électrique
      secondary: "#ffffff", // cartes claires
      background: "#0a0a0a", // fond noir
      text: "#e6e6e6",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 40,
      h2Size: 16,
      pSize: 9,
    },
    spacing: { sectionGap: 18, itemGap: 14 },
    layout: { leftColWidth: 50, skillsStyle: "points", showPhoto: true },
  },
  // ─── Trois modèles ATS-safe mono-colonne ───
  dev: {
    colors: {
      primary: "#0e9f6e",
      secondary: "#111827",
      background: "#ffffff",
      text: "#1f2937",
    },
    typography: {
      headingFont: "font-mono",
      bodyFont: "font-sans",
      h1Size: 30,
      h2Size: 13,
      pSize: 9,
    },
    spacing: { sectionGap: 18, itemGap: 14 },
    layout: { leftColWidth: 100, skillsStyle: "barres", showPhoto: false },
  },
  patissier: {
    colors: {
      primary: "#a05a2c",
      secondary: "#6b4423",
      background: "#ffffff",
      text: "#3a352f",
    },
    typography: {
      headingFont: "font-serif",
      bodyFont: "font-sans",
      h1Size: 34,
      h2Size: 15,
      pSize: 9,
    },
    spacing: { sectionGap: 18, itemGap: 14 },
    layout: { leftColWidth: 100, skillsStyle: "barres", showPhoto: false },
  },
  demandeur: {
    colors: {
      primary: "#2b4b80",
      secondary: "#1f2937",
      background: "#ffffff",
      text: "#2d2d2d",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 32,
      h2Size: 13,
      pSize: 9,
    },
    spacing: { sectionGap: 18, itemGap: 14 },
    layout: { leftColWidth: 100, skillsStyle: "barres", showPhoto: false },
  },
  sepia: {
    colors: {
      primary: "#e3c396",
      secondary: "#4a4238",
      background: "#4a4238",
      text: "#efe9df",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 28,
      h2Size: 13,
      pSize: 9,
    },
    spacing: { sectionGap: 22, itemGap: 14 },
    layout: { leftColWidth: 27, skillsStyle: "etoiles", showPhoto: true },
  },
  editorial: {
    colors: {
      primary: "#1d1d1c",
      secondary: "#e9dfd2",
      background: "#fdfcf9",
      text: "#2a2a28",
    },
    typography: {
      headingFont: "font-serif",
      bodyFont: "font-sans",
      h1Size: 46,
      h2Size: 17,
      pSize: 9.5,
    },
    spacing: { sectionGap: 24, itemGap: 16 },
    layout: { leftColWidth: 34, skillsStyle: "points", showPhoto: true },
  },
  soda: {
    colors: {
      primary: "#e8663c",
      secondary: "#35b8b2",
      background: "#ffffff",
      text: "#4a4a4a",
    },
    typography: {
      headingFont: "font-sans",
      bodyFont: "font-sans",
      h1Size: 34,
      h2Size: 13,
      pSize: 9,
    },
    spacing: { sectionGap: 22, itemGap: 16 },
    layout: { leftColWidth: 42, skillsStyle: "points", showPhoto: true },
  },
};

// ─── MÉTADONNÉES VITRINE (librairie) ───
// `accent` = couleur d'identité de la tuile (chrome, pas le CV).
// `surface` = teinte de fond du panneau poster.
export interface TemplateMeta {
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  surface: string;
  dark: boolean; // fond poster sombre → texte clair
}

export const TEMPLATE_META: TemplateMeta[] = [
  {
    id: "creatif",
    name: "Dark Studio",
    tagline: "Sombre, graphique, mémorable",
    description:
      "Deux colonnes sur fond charbon, typographie serif. Pour les profils créatifs qui veulent marquer au premier regard.",
    accent: "#8200db",
    surface: "#190922",
    dark: true,
  },
  {
    id: "moderne",
    name: "Moderne",
    tagline: "Structuré et lisible",
    description:
      "Bandeau latéral sombre, accent orange chaud, hiérarchie claire. Lecture rapide pour les recruteurs pressés.",
    accent: "#ff9147",
    surface: "#fbeede",
    dark: false,
  },
  {
    id: "classique",
    name: "Classique",
    tagline: "Sobre et intemporel",
    description:
      "Mise en page épurée, contrastes francs, zéro distraction. La valeur sûre pour les candidatures formelles.",
    accent: "#00a63e",
    surface: "#e7f4ea",
    dark: false,
  },
  {
    id: "avantgarde",
    name: "Avant-Garde",
    tagline: "Gris, jaune, structuré",
    description:
      "Bandeau gris, accent jaune, photo en vedette et deux colonnes nettes. Allure studio créatif, lecture facile.",
    accent: "#f5b81d",
    surface: "#f1efe9",
    dark: false,
  },
  {
    id: "elegant",
    name: "Élégant",
    tagline: "Raffiné, tons chauds",
    description:
      "Beige et or, serif délié, respirations généreuses. Une présence posée, soignée jusqu'au détail.",
    accent: "#4ad5e8",
    surface: "#e6f6f9",
    dark: false,
  },
  {
    id: "noir",
    name: "Noir Studio",
    tagline: "Sombre, bleu, portfolio",
    description:
      "Fond noir, bleu électrique, cartes arrondies et pastilles. Allure portfolio dense pour profils design et tech.",
    accent: "#2f6bff",
    surface: "#0f1115",
    dark: true,
  },
  {
    id: "dev",
    name: "Développeur",
    tagline: "Mono, net, ATS-safe",
    description:
      "Mono-colonne typographie monospace, accent émeraude. Pensé pour les profils tech et 100% lisible par les ATS.",
    accent: "#0e9f6e",
    surface: "#e7f6ef",
    dark: false,
  },
  {
    id: "patissier",
    name: "Pâtissier",
    tagline: "Serif chaleureux, soigné",
    description:
      "Mono-colonne serif centrée, accent caramel. Élégant et artisanal, tout en restant parfaitement lisible par les ATS.",
    accent: "#a05a2c",
    surface: "#f5ece2",
    dark: false,
  },
  {
    id: "demandeur",
    name: "Demandeur d'emploi",
    tagline: "Clair, standard, sûr",
    description:
      "Mono-colonne sobre, accent ardoise, titres soulignés. Le plus standard et le plus sûr face à n'importe quel ATS.",
    accent: "#2b4b80",
    surface: "#e8edf5",
    dark: false,
  },
  {
    id: "sepia",
    name: "Sépia",
    tagline: "Chaleureux et éditorial",
    description:
      "Fond brun charbon, colonne centrale beige avec photo en arche, compétences en étoiles. Une élégance terreuse qui se remarque.",
    accent: "#e3c396",
    surface: "#4a4238",
    dark: true,
  },
  {
    id: "editorial",
    name: "Éditorial",
    tagline: "Épuré, serif, magazine",
    description:
      "Panneau crème arrondi, grand nom serif display, timeline à losanges et compétences en pilules. Minimal et raffiné.",
    accent: "#c9b8a0",
    surface: "#f2ece2",
    dark: false,
  },
  {
    id: "soda",
    name: "Soda",
    tagline: "Frais, coloré, joueur",
    description:
      "Blobs dégradés orange et bleu, titres en bandeaux orange, accents turquoise. De l'énergie pour les métiers du contact.",
    accent: "#e8663c",
    surface: "#fdf1ec",
    dark: false,
  },
];

// ─── CV D'EXEMPLE (aperçus de la librairie uniquement) ───
export const SAMPLE_CV: CvData = {
  nom: "Mballa",
  prenom: "Aïcha",
  dateNaissance: "1996-04-12",
  lieuNaissance: "Yaoundé",
  nationalite: "Camerounaise",
  sexe: "Femme",
  situationFamiliale: "Célibataire",
  adresse: "Bastos, Yaoundé",
  telephone: "+237 6 99 12 34 56",
  telephone2: "",
  email: "aicha.mballa@email.cm",
  photo: null,
  objectif:
    "Designer produit avec 5 ans d'expérience en interfaces mobiles et web. Je conçois des parcours simples, testés auprès des utilisateurs, du premier croquis à la livraison.",
  posteVise: "Product Designer",
  loisirs: "Photographie, Voyage, Musique, Lecture",
  template: "creatif",
  couleur: "#8200db",
  liensSociaux: [
    { plateforme: "LinkedIn", url: "linkedin.com/in/aicha", icon: "fa-linkedin-in" },
    { plateforme: "Site web / Portfolio", url: "aicha.design", icon: "fa-globe" },
    { plateforme: "GitHub", url: "github.com/aicha", icon: "fa-github" },
  ],
  experiences: [
    {
      id: "s-exp-1",
      poste: "Product Designer",
      entreprise: "Kira Studio",
      lieu: "Douala",
      dateDebut: "2022-01",
      dateFin: "",
      description:
        "Refonte de l'app mobile, +18% de rétention.\nMise en place du design system partagé entre 3 équipes.",
      actuel: true,
    },
    {
      id: "s-exp-2",
      poste: "UI Designer",
      entreprise: "Orange CM",
      lieu: "Yaoundé",
      dateDebut: "2019-03",
      dateFin: "2021-12",
      description:
        "Conception d'écrans pour le service de paiement mobile.\nTests utilisateurs mensuels sur le terrain.",
      actuel: false,
    },
  ],
  formations: [
    {
      id: "s-for-1",
      diplome: "Master Design Numérique",
      etablissement: "IUT de Douala",
      lieu: "Douala",
      dateDebut: "2017",
      dateFin: "2019",
      description: "Mention bien. Projet de fin d'études primé.",
    },
    {
      id: "s-for-2",
      diplome: "Licence Arts Graphiques",
      etablissement: "Université de Yaoundé I",
      lieu: "Yaoundé",
      dateDebut: "2014",
      dateFin: "2017",
      description: "",
    },
  ],
  competences: [
    { id: "s-c1", nom: "Figma", niveau: 95 },
    { id: "s-c2", nom: "Prototypage", niveau: 85 },
    { id: "s-c3", nom: "Recherche UX", niveau: 80 },
    { id: "s-c4", nom: "Design System", niveau: 90 },
  ],
  langues: [
    { id: "s-l1", nom: "Français", niveau: "Bilingue" },
    { id: "s-l2", nom: "Anglais", niveau: "Courant" },
  ],
  references: [
    {
      id: "s-r1",
      nom: "Paul Etoa",
      poste: "Directeur",
      entreprise: "Kira Studio",
      telephone: "+237 6 70 00 00 00",
      email: "paul@kira.cm",
    },
  ],
  design: TEMPLATE_DESIGNS.creatif,
};

// CV d'exemple typé pour un template donné (couleurs/design cohérents).
export function sampleForTemplate(id: TemplateId): CvData {
  return { ...SAMPLE_CV, template: id, design: TEMPLATE_DESIGNS[id] };
}

// ─── POLICES SÉLECTIONNABLES POUR LE CV ───
// `cls` = classe Tailwind appliquée par les templates (racine + titres).
// IMPORTANT : ces littéraux doivent rester en clair ici pour que le JIT
// Tailwind génère les classes arbitraires `font-[family-name:…]`.
export interface CvFontOption {
  id: string;
  label: string;
  group: "Sans-serif" | "Serif" | "Display" | "Mono";
  cls: string;
}

export const CV_FONT_OPTIONS: CvFontOption[] = [
  { id: "nunito", label: "Nunito Sans", group: "Sans-serif", cls: "font-sans" },
  {
    id: "poppins",
    label: "Poppins",
    group: "Sans-serif",
    cls: "font-[family-name:var(--font-cv-poppins)]",
  },
  {
    id: "montserrat",
    label: "Montserrat",
    group: "Sans-serif",
    cls: "font-[family-name:var(--font-cv-montserrat)]",
  },
  {
    id: "space",
    label: "Space Grotesk",
    group: "Sans-serif",
    cls: "font-[family-name:var(--font-cv-space)]",
  },
  { id: "serif", label: "Serif système", group: "Serif", cls: "font-serif" },
  {
    id: "lora",
    label: "Lora",
    group: "Serif",
    cls: "font-[family-name:var(--font-cv-lora)]",
  },
  {
    id: "roboto-slab",
    label: "Roboto Slab",
    group: "Serif",
    cls: "font-[family-name:var(--font-cv-roboto-slab)]",
  },
  {
    id: "playfair",
    label: "Playfair Display",
    group: "Display",
    cls: "font-[family-name:var(--font-cv-playfair)]",
  },
  { id: "mono", label: "Monospace", group: "Mono", cls: "font-mono" },
];

