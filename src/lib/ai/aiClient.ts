// src/lib/ai/aiClient.ts
// Helper client : appelle la route serveur /api/ai + construit les prompts.
import type { CvData } from "../../types/cv";

export type AiProvider = "claude" | "gemini" | "deepseek" | "nvidia";

// Liste client-safe (aucune clé, aucun code serveur).
export const AI_PROVIDERS: { id: AiProvider; label: string }[] = [
  { id: "claude", label: "Claude (Anthropic)" },
  { id: "gemini", label: "Gemini (Google)" },
  { id: "deepseek", label: "DeepSeek" },
  { id: "nvidia", label: "NVIDIA NIM" },
];

export async function callAi(p: {
  provider: AiProvider;
  system?: string;
  prompt: string;
  model?: string;
}): Promise<string> {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(p),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erreur IA.");
  return data.text as string;
}

const SYSTEM_CV =
  "Tu es un expert en CV et en recrutement (ATS) francophone. Tu écris un français clair, professionnel, sans superlatifs creux ni emojis. Tu n'inventes jamais de faits : tu reformules uniquement ce qui est fourni.";

// Résumé compact du CV pour donner du contexte au modèle.
function cvDigest(cv: CvData): string {
  const exp = cv.experiences
    .filter((e) => e.poste.trim())
    .map((e) => `- ${e.poste} chez ${e.entreprise}: ${e.description}`)
    .join("\n");
  const comps = cv.competences
    .filter((c) => c.nom.trim())
    .map((c) => c.nom)
    .join(", ");
  return `Poste visé: ${cv.posteVise || "non précisé"}\nProfil: ${cv.objectif}\nCompétences: ${comps}\nExpériences:\n${exp}`;
}

// #1a — Réécriture d'une description d'expérience en puces ATS.
export function improveBulletsPrompt(poste: string, description: string) {
  return {
    system: SYSTEM_CV,
    prompt: `Réécris la description de ce poste en 3 à 5 puces percutantes orientées résultats, avec des verbes d'action et, quand c'est plausible, des indicateurs chiffrés. Garde les faits fournis, n'invente rien. Réponds uniquement par les puces (une par ligne, préfixées de "• ").

Poste: ${poste}
Description actuelle:
${description}`,
  };
}

// #2 — Lettre de motivation adaptée au CV + à l'offre.
export function coverLetterPrompt(
  cv: CvData,
  job: string,
  opts: { entreprise?: string; ton?: string } = {},
) {
  const ton = opts.ton || "professionnel et chaleureux";
  const dest = opts.entreprise?.trim()
    ? `l'entreprise « ${opts.entreprise.trim()} »`
    : "l'entreprise concernée";
  return {
    system: SYSTEM_CV,
    prompt: `Rédige une lettre de motivation en français adressée à ${dest}, sur un ton ${ton}. Appuie-toi UNIQUEMENT sur les faits du CV ci-dessous et sur l'offre. N'invente aucune expérience ni diplôme. Structure : accroche, adéquation profil/poste avec 2-3 preuves concrètes tirées du CV, motivation pour l'entreprise, formule de politesse. 250-350 mots. Pas de champ d'en-tête (ni adresse ni date), commence directement par « Madame, Monsieur, ». Réponds uniquement par le texte de la lettre.

Offre d'emploi :
${job}

CV :
${cvDigest(cv)}`,
  };
}

// #1b — Suggestions pour intégrer les mots-clés manquants de l'offre.
export function keywordSuggestionsPrompt(cv: CvData, missing: string[]) {
  return {
    system: SYSTEM_CV,
    prompt: `À partir du CV ci-dessous, propose des formulations concrètes (puces ou phrases) qui intègrent NATURELLEMENT et HONNÊTEMENT les mots-clés manquants de l'offre, sans mentir. Pour chaque mot-clé pertinent, propose une puce prête à coller. Ignore les mots-clés non pertinents pour ce profil et dis-le.

Mots-clés manquants: ${missing.join(", ")}

CV:
${cvDigest(cv)}`,
  };
}
