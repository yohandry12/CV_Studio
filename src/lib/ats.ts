// src/lib/ats.ts
// Moteur ATS strict, inspiré des règles d'analyse des grands ATS
// (Workday, Taleo, Greenhouse, iCIMS) : parsabilité machine, détection
// contact/sections, matching mots-clés vs offre, format mono-colonne,
// cohérence des dates. 100% local, déterministe.
import type { CvData } from "../types/cv";

export type Severity = "critical" | "high" | "medium" | "low";

export interface AtsIssue {
  severity: Severity;
  message: string;
  fix: string;
}

export interface AtsCategory {
  id: string;
  label: string;
  weight: number; // poids relatif
  score: number; // 0-100
  status: "scored" | "skipped";
  issues: AtsIssue[];
}

export interface AtsReport {
  score: number; // 0-100 pondéré
  tier: "ready" | "ok" | "risky" | "reject";
  verdict: string;
  usedPdf: boolean;
  categories: AtsCategory[];
  matchedKeywords: string[];
  missingKeywords: string[];
  summary: string;
}

export interface AtsInput {
  cvData: CvData;
  pdfText: string | null; // texte extrait du PDF uploadé (null si non fourni)
  jobDescription: string; // offre collée ("" si aucune)
}

// ─── Texte ───
const deburr = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const norm = (s: string) => deburr(s).toLowerCase();

const STOPWORDS = new Set(
  (
    "le la les un une des de du au aux et ou ni mais donc or car que qui quoi dont " +
    "ce cet cette ces mon ton son notre votre leur ses mes tes nos vos leurs " +
    "je tu il elle nous vous ils elles on se sa son a as ont est sont etre avoir " +
    "pour par sur sous dans avec sans entre vers chez plus moins tres bien aussi " +
    "comme tout tous toute toutes meme aux en y ne pas plus jamais deja " +
    "the a an and or of to in on for with at by from as is are be been being this " +
    "that these those your our their his her its will shall can could should would " +
    "we you they it he she i me my mine not no yes do does did has have had"
  ).split(/\s+/),
);

function tokens(text: string): string[] {
  return norm(text)
    .replace(/[^a-z0-9\s+#.]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t) && !/^\d+$/.test(t));
}

// Texte canonique reconstruit depuis les données (vérité de contenu).
export function canonicalCvText(cv: CvData): string {
  const parts: string[] = [
    cv.prenom,
    cv.nom,
    cv.posteVise,
    cv.email,
    cv.telephone,
    cv.adresse,
    cv.objectif,
    cv.loisirs,
  ];
  cv.experiences.forEach((e) =>
    parts.push(e.poste, e.entreprise, e.lieu, e.description),
  );
  cv.formations.forEach((f) =>
    parts.push(f.diplome, f.etablissement, f.lieu, f.description),
  );
  cv.competences.forEach((c) => parts.push(c.nom));
  cv.langues.forEach((l) => parts.push(l.nom));
  return parts.filter(Boolean).join(" \n ");
}

// Extrait les mots-clés candidats d'une offre (fréquence décroissante).
export function extractKeywords(jd: string, limit = 25): string[] {
  const freq = new Map<string, number>();
  for (const t of tokens(jd)) freq.set(t, (freq.get(t) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([w]) => w);
}

const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const PHONE_RE = /(?:\+?\d[\s.-]?){8,}/;

// Templates multi-colonnes / graphiques : risque ATS connu.
const TEMPLATE_RISK: Record<
  CvData["template"],
  { level: Severity; note: string }
> = {
  classique: {
    level: "low",
    note: "mise en page proche d'une colonne, lisible",
  },
  moderne: {
    level: "medium",
    note: "bandeau latéral : risque de lecture désordonnée",
  },
  avantgarde: {
    level: "high",
    note: "blocs colorés multi-colonnes mal lus par les ATS",
  },
  creatif: {
    level: "high",
    note: "deux colonnes + graphismes : lecture machine fragile",
  },
  elegant: {
    level: "high",
    note: "deux colonnes serif : ordre de lecture incertain",
  },
  noir: {
    level: "high",
    note: "fond sombre, cartes et colonnes multiples : très mal lu par les ATS",
  },
  dev: {
    level: "low",
    note: "mono-colonne, texte réel : excellente lecture machine",
  },
  patissier: {
    level: "low",
    note: "mono-colonne, fond blanc : très bien lu par les ATS",
  },
  demandeur: {
    level: "low",
    note: "mono-colonne standard : lecture machine optimale",
  },
  sepia: {
    level: "high",
    note: "trois colonnes sur fond sombre : lecture machine fragile",
  },
  editorial: {
    level: "medium",
    note: "panneau latéral : risque de lecture désordonnée",
  },
  soda: {
    level: "high",
    note: "deux colonnes + blobs graphiques : mal lu par les ATS",
  },
};

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function analyzeAts(input: AtsInput): AtsReport {
  const { cvData: cv, pdfText, jobDescription } = input;
  const usedPdf = !!pdfText && pdfText.trim().length > 0;
  const docText = canonicalCvText(cv);
  const docTokens = tokens(docText);
  const wordCount = docTokens.length;

  const categories: AtsCategory[] = [];

  // 1. PARSABILITÉ (lecture machine du PDF) ───────────────────
  {
    const issues: AtsIssue[] = [];
    let score = 100;
    let status: AtsCategory["status"] = "scored";
    if (pdfText === null) {
      status = "skipped";
      score = 0;
      issues.push({
        severity: "medium",
        message:
          "Aucun fichier fourni : la lecture machine n'a pas été testée.",
        fix: "Téléverse le PDF ou le Word (.docx) que tu comptes envoyer pour tester sa parsabilité réelle.",
      });
    } else {
      const len = pdfText.trim().length;
      if (len < 200) {
        score = 0;
        issues.push({
          severity: "critical",
          message:
            "Le PDF ne contient quasiment aucun texte sélectionnable (PDF image). Un ATS ne peut rien lire : score réel proche de 0.",
          fix: "Exporte la version « PDF ATS (texte) » depuis l'éditeur : le contenu devient sélectionnable et lisible par les ATS.",
        });
      } else {
        const ptext = norm(pdfText);
        const emailOk = EMAIL_RE.test(pdfText);
        const phoneOk = PHONE_RE.test(pdfText);
        const nameOk = !!cv.nom && ptext.includes(norm(cv.nom));
        const expTitles = cv.experiences.filter((e) => e.poste.trim());
        const expFound = expTitles.filter((e) =>
          ptext.includes(norm(e.poste)),
        ).length;
        const expRatio = expTitles.length ? expFound / expTitles.length : 1;
        score =
          (emailOk ? 25 : 0) +
          (phoneOk ? 15 : 0) +
          (nameOk ? 25 : 0) +
          Math.round(expRatio * 35);
        if (!emailOk)
          issues.push({
            severity: "high",
            message: "L'email n'est pas extractible du fichier.",
            fix: "Mets l'email en texte simple, hors en-tête/pied de page et hors image.",
          });
        if (expRatio < 1)
          issues.push({
            severity: "high",
            message: `Seulement ${expFound}/${expTitles.length} intitulés de poste sont lisibles dans le fichier.`,
            fix: "Évite les colonnes et les zones graphiques qui cassent l'ordre de lecture.",
          });
        if (len < 600)
          issues.push({
            severity: "medium",
            message:
              "Très peu de texte lu : le PDF est probablement partiellement rasterisé.",
            fix: "Utilise l'export PDF texte pour garantir un contenu complet.",
          });
      }
    }
    categories.push({
      id: "parsability",
      label: "Parsabilité (lecture machine)",
      weight: 25,
      score: clamp(score),
      status,
      issues,
    });
  }

  // 2. CONTACT ────────────────────────────────────────────────
  {
    const issues: AtsIssue[] = [];
    let score = 100;
    const emailOk = EMAIL_RE.test(cv.email || "");
    const phoneDigits = (cv.telephone || "").replace(/\D/g, "");
    const phoneOk = phoneDigits.length >= 8;
    const nameOk = !!(cv.nom.trim() && cv.prenom.trim());
    if (!emailOk) {
      score -= 45;
      issues.push({
        severity: "critical",
        message: "Email manquant ou invalide.",
        fix: "Ajoute un email professionnel valide (prenom.nom@domaine.com).",
      });
    }
    if (!phoneOk) {
      score -= 30;
      issues.push({
        severity: "high",
        message: "Numéro de téléphone absent ou trop court.",
        fix: "Ajoute un numéro joignable au format international (+237 …).",
      });
    }
    if (!nameOk) {
      score -= 25;
      issues.push({
        severity: "high",
        message: "Nom et prénom incomplets.",
        fix: "Renseigne nom ET prénom dans l'étape Informations personnelles.",
      });
    }
    categories.push({
      id: "contact",
      label: "Coordonnées",
      weight: 10,
      score: clamp(score),
      status: "scored",
      issues,
    });
  }

  // 3. SECTIONS ───────────────────────────────────────────────
  {
    const issues: AtsIssue[] = [];
    let score = 100;
    const hasObjectif = cv.objectif.trim().length >= 40;
    const hasExp = cv.experiences.some((e) => e.poste.trim());
    const hasForm = cv.formations.some((f) => f.diplome.trim());
    const hasComp = cv.competences.filter((c) => c.nom.trim()).length >= 3;
    if (!hasExp) {
      score -= 40;
      issues.push({
        severity: "critical",
        message: "Aucune expérience professionnelle détectée.",
        fix: "Ajoute au moins une expérience avec intitulé, entreprise et dates.",
      });
    }
    if (!hasForm) {
      score -= 25;
      issues.push({
        severity: "high",
        message: "Aucune formation détectée.",
        fix: "Renseigne ta formation principale (diplôme, établissement, année).",
      });
    }
    if (!hasComp) {
      score -= 20;
      issues.push({
        severity: "medium",
        message: "Moins de 3 compétences listées.",
        fix: "Liste 6 à 12 compétences clés, alignées sur le poste visé.",
      });
    }
    if (!hasObjectif) {
      score -= 15;
      issues.push({
        severity: "medium",
        message: "Résumé/objectif trop court ou absent.",
        fix: "Ajoute un résumé de 2-3 phrases avec ton métier et tes mots-clés.",
      });
    }
    categories.push({
      id: "sections",
      label: "Sections standard",
      weight: 15,
      score: clamp(score),
      status: "scored",
      issues,
    });
  }

  // 4. MOTS-CLÉS vs OFFRE ─────────────────────────────────────
  let matchedKeywords: string[] = [];
  let missingKeywords: string[] = [];
  {
    const issues: AtsIssue[] = [];
    let score: number;
    const status: AtsCategory["status"] = "scored";
    const kws = extractKeywords(jobDescription);
    if (jobDescription.trim().length < 30 || kws.length === 0) {
      const distinct = new Set(docTokens).size;
      const richness = wordCount ? distinct / wordCount : 0;
      score = clamp(40 + richness * 120 + Math.min(distinct, 40));
      issues.push({
        severity: "low",
        message: "Aucune offre fournie : matching mots-clés non ciblé.",
        fix: "Colle la description du poste pour un score de pertinence réel (comme un vrai ATS).",
      });
    } else {
      const docSet = new Set(docTokens);
      matchedKeywords = kws.filter((k) => docSet.has(k));
      missingKeywords = kws.filter((k) => !docSet.has(k));
      const ratio = matchedKeywords.length / kws.length;
      score = clamp(ratio * 100);
      if (ratio < 0.5)
        issues.push({
          severity: "high",
          message: `Couverture des mots-clés de l'offre faible : ${matchedKeywords.length}/${kws.length}.`,
          fix: "Reprends les termes exacts de l'offre (intitulés, outils, compétences) dans tes expériences et compétences.",
        });
      else if (ratio < 0.75)
        issues.push({
          severity: "medium",
          message: `Couverture moyenne : ${matchedKeywords.length}/${kws.length} mots-clés.`,
          fix: "Ajoute les mots-clés manquants listés ci-dessous là où c'est honnête.",
        });
    }
    categories.push({
      id: "keywords",
      label: "Pertinence / mots-clés",
      weight: 25,
      score,
      status,
      issues,
    });
  }

  // 5. FORMAT & LISIBILITÉ ────────────────────────────────────
  {
    const issues: AtsIssue[] = [];
    let score = 100;
    const risk = TEMPLATE_RISK[cv.template];
    if (risk.level === "high") {
      score -= 35;
      issues.push({
        severity: "high",
        message: `Modèle à risque ATS (${risk.note}).`,
        fix: "Pour une candidature passant par un ATS, préfère le modèle « Classique » mono-colonne, ou envoie le PDF ATS texte.",
      });
    } else if (risk.level === "medium") {
      score -= 18;
      issues.push({
        severity: "medium",
        message: `Mise en page partiellement à risque (${risk.note}).`,
        fix: "Vérifie l'ordre de lecture, ou utilise l'export PDF texte mono-colonne.",
      });
    }
    if (cv.design?.layout.showPhoto) {
      score -= 12;
      issues.push({
        severity: "medium",
        message:
          "Photo présente : beaucoup d'ATS l'ignorent ou la rejettent (biais).",
        fix: "Retire la photo pour les candidatures via ATS (option dans Personnalisation).",
      });
    }
    if (wordCount < 250) {
      score -= 25;
      issues.push({
        severity: "high",
        message: `CV trop court (${wordCount} mots utiles).`,
        fix: "Étoffe les descriptions d'expériences avec des réalisations chiffrées.",
      });
    } else if (wordCount > 1100) {
      score -= 12;
      issues.push({
        severity: "low",
        message: `CV très dense (${wordCount} mots).`,
        fix: "Resserre sur 1 page : garde les réalisations les plus fortes.",
      });
    }
    const hasNumbers = /\d/.test(
      cv.experiences.map((e) => e.description).join(" "),
    );
    if (cv.experiences.some((e) => e.poste.trim()) && !hasNumbers) {
      score -= 10;
      issues.push({
        severity: "low",
        message: "Aucun résultat chiffré dans les expériences.",
        fix: "Quantifie l'impact (%, montants, volumes) : les ATS et recruteurs valorisent les chiffres.",
      });
    }
    categories.push({
      id: "format",
      label: "Format & lisibilité",
      weight: 15,
      score: clamp(score),
      status: "scored",
      issues,
    });
  }

  // 6. DATES & COHÉRENCE ──────────────────────────────────────
  {
    const issues: AtsIssue[] = [];
    let score = 100;
    const exps = cv.experiences.filter((e) => e.poste.trim());
    const missingDates = exps.filter((e) => !e.dateDebut.trim()).length;
    if (missingDates > 0) {
      score -= Math.min(50, missingDates * 25);
      issues.push({
        severity: "high",
        message: `${missingDates} expérience(s) sans date de début.`,
        fix: "Renseigne les dates (MM/AAAA) : les ATS rejettent les expériences non datées.",
      });
    }
    const dated = exps.filter((e) => e.dateDebut.trim()).map((e) => e.dateDebut);
    let outOfOrder = false;
    for (let i = 1; i < dated.length; i++)
      if (dated[i] > dated[i - 1]) outOfOrder = true;
    if (outOfOrder) {
      score -= 20;
      issues.push({
        severity: "medium",
        message:
          "Expériences non classées de la plus récente à la plus ancienne.",
        fix: "Classe en antéchronologique (poste actuel en premier).",
      });
    }
    categories.push({
      id: "dates",
      label: "Dates & cohérence",
      weight: 10,
      score: clamp(score),
      status: "scored",
      issues,
    });
  }

  // ─── Score pondéré (renormalisé sur les catégories testées) ───
  const scored = categories.filter((c) => c.status === "scored");
  const totalW = scored.reduce((s, c) => s + c.weight, 0) || 1;
  const score = clamp(
    scored.reduce((s, c) => s + c.score * c.weight, 0) / totalW,
  );

  let tier: AtsReport["tier"];
  let verdict: string;
  if (score >= 85) {
    tier = "ready";
    verdict = "Prêt à postuler";
  } else if (score >= 70) {
    tier = "ok";
    verdict = "Acceptable, à optimiser";
  } else if (score >= 50) {
    tier = "risky";
    verdict = "Risqué — corrections recommandées";
  } else {
    tier = "reject";
    verdict = "Non postulable — corrections majeures";
  }

  const criticals = categories
    .flatMap((c) => c.issues)
    .filter((i) => i.severity === "critical").length;
  const summary = criticals
    ? `${criticals} problème(s) bloquant(s) à corriger avant tout envoi.`
    : tier === "ready"
      ? "Aucun blocage majeur : ce CV peut passer un ATS."
      : "Pas de blocage critique, mais des optimisations augmenteraient tes chances.";

  return {
    score,
    tier,
    verdict,
    usedPdf,
    categories,
    matchedKeywords,
    missingKeywords,
    summary,
  };
}
