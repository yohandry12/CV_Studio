// src/store/useCvStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { CvData } from "../types/cv";

// On définit ce que contient notre store (les données + les fonctions de modification)
type ArrayName =
  | "experiences"
  | "formations"
  | "competences"
  | "langues"
  | "references";

type ArrayItem<A extends ArrayName> =
  CvData[A] extends Array<infer U> ? U & { id: string } : never;

// Un CV enregistré dans la bibliothèque (multi-CV).
export interface CvDoc {
  id: string;
  name: string;
  updatedAt: number;
  data: CvData;
}

interface CvStore {
  cvData: CvData;
  // Bibliothèque multi-CV : liste des CV enregistrés + id du CV actif.
  docs: CvDoc[];
  activeId: string;

  // Enregistrer le CV courant dans le slot actif (renomme si name fourni).
  saveCv: (name?: string) => void;
  // Créer un nouveau CV vierge et basculer dessus.
  newCv: () => void;
  // Charger un CV de la bibliothèque (sauvegarde le courant avant).
  loadCv: (id: string) => void;
  // Supprimer un CV (jamais le dernier).
  deleteCv: (id: string) => void;
  // Renommer un CV.
  renameCv: (id: string, name: string) => void;
  // Dupliquer un CV et basculer sur la copie.
  duplicateCv: (id: string) => void;

  // Modifier un champ texte simple (nom, prenom, objectif...)
  updateField: <K extends keyof CvData>(field: K, value: CvData[K]) => void;

  // Gérer les liens sociaux
  updateSocialLink: (index: number, url: string) => void;

  // Gérer les tableaux dynamiques (expériences, formations, etc.)
  addArrayItem: <A extends ArrayName>(
    arrayName: A,
    item: Omit<ArrayItem<A>, "id">,
  ) => void;
  updateArrayItem: <A extends ArrayName, K extends keyof ArrayItem<A>>(
    arrayName: A,
    id: string,
    field: K,
    value: ArrayItem<A>[K],
  ) => void;
  removeArrayItem: <A extends ArrayName>(arrayName: A, id: string) => void;
}

// L'état initial, exactement comme ton fichier Vanilla
const initialData: CvData = {
  nom: "",
  prenom: "",
  dateNaissance: "",
  lieuNaissance: "",
  nationalite: "Camerounaise",
  sexe: "",
  situationFamiliale: "",
  adresse: "",
  telephone: "",
  telephone2: "",
  email: "",
  photo: null,
  objectif: "",
  posteVise: "",
  loisirs: "",
  template: "creatif",
  couleur: "#059669",
  liensSociaux: [
    { plateforme: "LinkedIn", url: "", icon: "fa-linkedin-in" },
    { plateforme: "Facebook", url: "", icon: "fa-facebook-f" },
    { plateforme: "Twitter / X", url: "", icon: "fa-x-twitter" },
    { plateforme: "Instagram", url: "", icon: "fa-instagram" },
    { plateforme: "GitHub", url: "", icon: "fa-github" },
    { plateforme: "Site web / Portfolio", url: "", icon: "fa-globe" },
  ],
  experiences: [
    {
      id: uuidv4(),
      poste: "",
      entreprise: "",
      lieu: "",
      dateDebut: "",
      dateFin: "",
      description: "",
      actuel: false,
    },
  ],
  formations: [
    {
      id: uuidv4(),
      diplome: "",
      etablissement: "",
      lieu: "",
      dateDebut: "",
      dateFin: "",
      description: "",
    },
  ],
  competences: [{ id: uuidv4(), nom: "", niveau: 75 }],
  langues: [{ id: uuidv4(), nom: "", niveau: "Intermédiaire" }],
  references: [
    {
      id: uuidv4(),
      nom: "",
      poste: "",
      entreprise: "",
      telephone: "",
      email: "",
    },
  ],
  design: {
    colors: {
      primary: "#059669",
      secondary: "#047857",
      background: "#ffffff",
      text: "#18181b",
    },
    typography: {
      headingFont: "font-serif",
      bodyFont: "font-sans",
      h1Size: 34,
      h2Size: 16,
      pSize: 9,
    },
    spacing: {
      sectionGap: 24,
      itemGap: 12,
    },
    layout: {
      leftColWidth: 35, // 35%
      skillsStyle: "barres", // 'barres', 'points', 'etoiles'
      showPhoto: true,
    },
  },
};

// ── Helpers multi-CV ──
const now = () => Date.now();
const clone = <T>(o: T): T =>
  typeof structuredClone === "function"
    ? structuredClone(o)
    : (JSON.parse(JSON.stringify(o)) as T);

// Nom auto à partir du contenu (pour la bibliothèque).
function autoName(cv: CvData): string {
  const n = `${cv.prenom} ${cv.nom}`.trim();
  if (n && cv.posteVise) return `${n} — ${cv.posteVise}`;
  if (n) return n;
  if (cv.posteVise) return cv.posteVise;
  return "CV sans titre";
}

// Recopie le cvData courant dans le doc actif (snapshot avant bascule).
function snapshotActive(state: {
  docs: CvDoc[];
  activeId: string;
  cvData: CvData;
}): CvDoc[] {
  return state.docs.map((d) =>
    d.id === state.activeId
      ? {
          ...d,
          data: clone(state.cvData),
          updatedAt: now(),
          name: d.name || autoName(state.cvData),
        }
      : d,
  );
}

const firstId = uuidv4();

export const useCvStore = create<CvStore>()(
  persist(
    (set) => ({
      cvData: initialData,
      docs: [
        {
          id: firstId,
          name: autoName(initialData),
          updatedAt: now(),
          data: clone(initialData),
        },
      ],
      activeId: firstId,

      saveCv: (name) =>
        set((state) => ({
          docs: state.docs.map((d) =>
            d.id === state.activeId
              ? {
                  ...d,
                  data: clone(state.cvData),
                  updatedAt: now(),
                  name: name?.trim() || d.name || autoName(state.cvData),
                }
              : d,
          ),
        })),

      newCv: () =>
        set((state) => {
          const docs = snapshotActive(state);
          const id = uuidv4();
          const fresh = clone(initialData);
          return {
            docs: [
              ...docs,
              { id, name: "CV sans titre", updatedAt: now(), data: fresh },
            ],
            activeId: id,
            cvData: clone(fresh),
          };
        }),

      loadCv: (id) =>
        set((state) => {
          const docs = snapshotActive(state);
          const target = docs.find((d) => d.id === id);
          if (!target) return { docs };
          return { docs, activeId: id, cvData: clone(target.data) };
        }),

      deleteCv: (id) =>
        set((state) => {
          if (state.docs.length <= 1) return state;
          const snap = snapshotActive(state);
          const docs = snap.filter((d) => d.id !== id);
          if (id !== state.activeId) return { docs };
          // Le CV actif a été supprimé : on bascule sur le premier restant.
          return { docs, activeId: docs[0].id, cvData: clone(docs[0].data) };
        }),

      renameCv: (id, name) =>
        set((state) => ({
          docs: state.docs.map((d) =>
            d.id === id ? { ...d, name: name.trim() || d.name } : d,
          ),
        })),

      duplicateCv: (id) =>
        set((state) => {
          const docs = snapshotActive(state);
          const src = docs.find((d) => d.id === id);
          if (!src) return { docs };
          const newId = uuidv4();
          const copy: CvDoc = {
            id: newId,
            name: `${src.name} (copie)`,
            updatedAt: now(),
            data: clone(src.data),
          };
          return {
            docs: [...docs, copy],
            activeId: newId,
            cvData: clone(copy.data),
          };
        }),


  // Fonction générique pour modifier une info personnelle, le template ou la couleur
  updateField: (field, value) =>
    set((state) => ({
      cvData: { ...state.cvData, [field]: value },
    })),

  // Mise à jour d'un lien social spécifique
  updateSocialLink: (index, url) =>
    set((state) => {
      const newLinks = [...state.cvData.liensSociaux];
      newLinks[index] = { ...newLinks[index], url };
      return { cvData: { ...state.cvData, liensSociaux: newLinks } };
    }),

  // Ajouter un élément (on lui génère automatiquement un ID)
  addArrayItem: <A extends ArrayName>(
    arrayName: A,
    item: Omit<ArrayItem<A>, "id">,
  ) =>
    set((state) => ({
      cvData: {
        ...state.cvData,
        [arrayName]: [
          ...(state.cvData[arrayName] as unknown as ArrayItem<A>[]),
          { id: uuidv4(), ...item },
        ],
      },
    })),

  // Modifier un élément précis dans un tableau via son ID
  updateArrayItem: <A extends ArrayName, K extends keyof ArrayItem<A>>(
    arrayName: A,
    id: string,
    field: K,
    value: ArrayItem<A>[K],
  ) =>
    set((state) => {
      const array = state.cvData[arrayName] as unknown as ArrayItem<A>[];
      const newArray = array.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      );
      return { cvData: { ...state.cvData, [arrayName]: newArray } };
    }),

  // Supprimer un élément d'un tableau
  removeArrayItem: <A extends ArrayName>(arrayName: A, id: string) =>
    set((state) => {
      const array = state.cvData[arrayName] as unknown as ArrayItem<A>[];
      // On bloque la suppression s'il ne reste qu'un seul élément (comme dans ton code Vanilla)
      if (array.length <= 1) return state;

      return {
        cvData: {
          ...state.cvData,
          [arrayName]: array.filter((item) => item.id !== id),
        },
      };
    }),
    }),
    {
      name: "cv-storage",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Migration v0→v1 : les anciens utilisateurs n'avaient que `cvData`.
      // On amorce la bibliothèque multi-CV à partir de leur CV existant.
      migrate: (persisted: unknown, version) => {
        const p = persisted as Partial<CvStore> | undefined;
        if (!p) return p;
        if (version < 1 || !p.docs || p.docs.length === 0) {
          const data = (p.cvData as CvData) ?? initialData;
          const id = uuidv4();
          p.docs = [{ id, name: autoName(data), updatedAt: now(), data }];
          p.activeId = id;
        }
        return p;
      },
    },
  ),
);
