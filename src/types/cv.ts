// src/types/cv.ts

export interface SocialLink {
  plateforme: string;
  url: string;
  icon: string;
}

export interface Experience {
  id: string; // Ajout capital pour React
  poste: string;
  entreprise: string;
  lieu: string;
  dateDebut: string;
  dateFin: string;
  description: string;
  actuel: boolean;
}

export interface Formation {
  id: string;
  diplome: string;
  etablissement: string;
  lieu: string;
  dateDebut: string;
  dateFin: string;
  description: string;
}

export interface Competence {
  id: string;
  nom: string;
  niveau: number;
}

export interface Langue {
  id: string;
  nom: string;
  niveau: string;
}

export interface Reference {
  id: string;
  nom: string;
  poste: string;
  entreprise: string;
  telephone: string;
  email: string;
}

export interface Design {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    h1Size: number;
    h2Size: number;
    pSize: number;
  };
  spacing: {
    sectionGap: number;
    itemGap: number;
  };
  layout: {
    leftColWidth: number;
    skillsStyle: "barres" | "points" | "etoiles";
    showPhoto: boolean;
  };
}

// Le type principal qui regroupe tout
export interface CvData {
  nom: string;
  prenom: string;
  dateNaissance: string;
  lieuNaissance: string;
  nationalite: string;
  sexe: string;
  situationFamiliale: string;
  adresse: string;
  telephone: string;
  telephone2: string;
  email: string;
  photo: string | null;
  objectif: string;
  posteVise: string;
  loisirs: string;
  template:
    | "creatif"
    | "classique"
    | "moderne"
    | "elegant"
    | "avantgarde"
    | "noir"
    | "dev"
    | "patissier"
    | "demandeur"
    | "sepia"
    | "editorial"
    | "soda";
  couleur: string;
  liensSociaux: SocialLink[];
  experiences: Experience[];
  formations: Formation[];
  competences: Competence[];
  langues: Langue[];
  references: Reference[];
  design: Design;
}
