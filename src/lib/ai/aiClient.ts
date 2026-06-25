// src/lib/ai/aiClient.ts
// Helper client : appelle la route serveur /api/ai + construit les prompts.
import type { CvData } from "../../types/cv";

export type AiProvider =
  | "claude"
  | "gemini"
  | "deepseek"
  | "nvidia"
  | "ollama";

// Liste client-safe (aucune clé, aucun code serveur).
export const AI_PROVIDERS: { id: AiProvider; label: string }[] = [
  { id: "ollama", label: "Ollama (local — sans clé)" },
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

// Génère puis relit/corrige le texte en 2e passe. Indispensable pour les petits
// modèles locaux (Ollama) qui laissent des fautes au 1er jet. Par défaut on ne
// relit que pour Ollama ; les modèles cloud sont déjà propres. Si la relecture
// échoue, on renvoie le 1er jet plutôt que de planter.
export async function callAiRefined(p: {
  provider: AiProvider;
  system?: string;
  prompt: string;
  model?: string;
  revise?: boolean;
}): Promise<string> {
  const first = await callAi(p);
  const shouldRevise = p.revise ?? p.provider === "ollama";
  if (!shouldRevise || !first.trim()) return first;
  try {
    const pr = proofreadPrompt(first);
    return await callAi({
      provider: p.provider,
      system: pr.system,
      prompt: pr.prompt,
      model: p.model,
    });
  } catch {
    return first;
  }
}

const SYSTEM_CV =
  "Tu es un expert en CV et en recrutement (ATS) francophone. Tu écris un français IRRÉPROCHABLE : grammaire, conjugaison, orthographe et accords parfaits. Phrases courtes et directes, une idée par phrase. Pas de formulations alambiquées, pas de superlatifs creux, pas d'emojis. Vocabulaire précis et professionnel. Tu n'inventes jamais de faits : tu reformules uniquement ce qui est fourni. Avant de répondre, relis-toi mentalement et corrige toute faute.";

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
    prompt: `Rédige une lettre de motivation en français adressée à ${dest}, sur un ton ${ton}. Appuie-toi UNIQUEMENT sur les faits du CV ci-dessous et sur l'offre. N'invente aucune expérience ni diplôme.

Exigences de rédaction (impératives) :
- Introduction claire et directe : annonce le poste visé dès la 1re phrase, sans tournure alambiquée.
- Phrases courtes (20 mots maximum), une seule idée par phrase.
- Vocabulaire professionnel et précis ; évite les formules creuses et les répétitions.
- Quand le profil mêle plusieurs domaines (ex : développement web et événementiel), montre explicitement leur cohérence et la valeur de cette complémentarité pour le poste.
- Zéro faute de grammaire, de conjugaison, d'orthographe ou d'accord.

Structure : accroche, adéquation profil/poste avec 2-3 preuves concrètes tirées du CV, motivation pour l'entreprise, formule de politesse. 250-350 mots. Pas de champ d'en-tête (ni adresse ni date), commence directement par « Madame, Monsieur, ». Réponds uniquement par le texte de la lettre.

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

// Passe de relecture : corrige la forme sans toucher au fond ni au format.
export function proofreadPrompt(text: string) {
  return {
    system: SYSTEM_CV,
    prompt: `Relis et corrige le texte ci-dessous. Tu dois :
- corriger TOUTES les fautes de grammaire, de conjugaison, d'orthographe et d'accord ;
- raccourcir les phrases trop longues (20 mots maximum, une idée par phrase) ;
- supprimer les formulations alambiquées et remplacer le vocabulaire impropre par un mot juste ;
- supprimer les répétitions.

Ne change NI les faits, NI le sens, NI la langue (français), NI la structure, NI le format (si le texte est en puces, garde des puces). Réponds UNIQUEMENT par le texte corrigé, sans introduction ni commentaire.

Texte à corriger :
${text}`,
  };
}
