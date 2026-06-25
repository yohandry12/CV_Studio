// src/app/chat/page.tsx — Chatbot. LLM par défaut : Ollama (local, sans clé).
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send, Loader2 } from "lucide-react";
import {
  callAi,
  AI_PROVIDERS,
  type AiProvider,
} from "../../lib/ai/aiClient";
import MascotArt from "../../components/mascot/MascotArt";
import { useCvStore } from "../../store/useCvStore";
import type { CvData } from "../../types/cv";

type Role = "user" | "assistant";
interface Msg {
  role: Role;
  content: string;
}

const CHAT_SYSTEM =
  "Tu es l'assistant de CV Studio, un robot sympathique et serviable. Tu réponds en français, de façon claire, concise et chaleureuse. Tu accompagnes l'utilisateur sur TOUTES les parties de son CV : objectif/profil, poste visé, expériences, formations, compétences, langues, loisirs, et la lettre de motivation. Tu donnes des conseils concrets et actionnables pour perfectionner chaque section (verbes d'action, résultats chiffrés, mots-clés ATS, clarté, orthographe). Tu t'appuies sur le CV réel de l'utilisateur fourni ci-dessous ; tu n'inventes jamais de faits, tu proposes des reformulations à partir de ce qui existe. Français irréprochable, phrases courtes.";

// Résumé du CV en cours (toutes sections) → contexte donné au modèle pour qu'il
// conseille sur le CV réel de l'utilisateur. Renvoie "" si le CV est vide.
function cvContext(cv: CvData): string {
  const lines: string[] = [];
  const id = `${cv.prenom} ${cv.nom}`.trim();
  if (id) lines.push(`Candidat : ${id}`);
  if (cv.posteVise) lines.push(`Poste visé : ${cv.posteVise}`);
  if (cv.objectif) lines.push(`Profil / objectif : ${cv.objectif}`);

  const exp = cv.experiences
    .filter((e) => e.poste.trim() || e.entreprise.trim())
    .map(
      (e) =>
        `- ${e.poste || "?"} chez ${e.entreprise || "?"}${e.description ? ` : ${e.description}` : ""}`,
    );
  if (exp.length) lines.push(`Expériences :\n${exp.join("\n")}`);

  const form = cv.formations
    .filter((f) => f.diplome.trim() || f.etablissement.trim())
    .map((f) => `- ${f.diplome || "?"} (${f.etablissement || "?"})`);
  if (form.length) lines.push(`Formations :\n${form.join("\n")}`);

  const comp = cv.competences.filter((c) => c.nom.trim()).map((c) => c.nom);
  if (comp.length) lines.push(`Compétences : ${comp.join(", ")}`);

  const lang = cv.langues
    .filter((l) => l.nom.trim())
    .map((l) => `${l.nom} (${l.niveau})`);
  if (lang.length) lines.push(`Langues : ${lang.join(", ")}`);

  if (cv.loisirs) lines.push(`Loisirs : ${cv.loisirs}`);

  if (!lines.length)
    return "Le CV de l'utilisateur est encore vide. Invite-le à le remplir dans l'éditeur, et propose-lui de l'aider section par section.";
  // Cap de sécurité : le système est borné à 4000 caractères côté serveur.
  const body = lines.join("\n").slice(0, 3000);
  return `=== CV ACTUEL DE L'UTILISATEUR ===\n${body}\n=== FIN DU CV ===`;
}

// Construit la transcription de la conversation en un seul prompt (l'endpoint
// /api/ai est mono-message ; on replie l'historique dedans pour le multi-tours).
function buildPrompt(history: Msg[]): string {
  const lines = history.map(
    (m) => `${m.role === "user" ? "Utilisateur" : "Assistant"}: ${m.content}`,
  );
  return `${lines.join("\n\n")}\n\nAssistant:`;
}

const SUGGESTIONS = [
  "Améliore la description de mes expériences.",
  "Reformule mon objectif de profil.",
  "Quelles compétences ajouter pour mon poste visé ?",
  "Aide-moi à écrire ma lettre de motivation.",
  "Quels mots-clés ATS me manquent ?",
];

export default function ChatPage() {
  const { cvData } = useCvStore();
  const [provider, setProvider] = useState<AiProvider>("ollama");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;
    setError(null);
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const reply = await callAi({
        provider,
        system: `${CHAT_SYSTEM}\n\n${cvContext(cvData)}`,
        prompt: buildPrompt(next),
      });
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur IA.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-canvas text-ink">
      {/* En-tête */}
      <header className="border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[820px] items-center justify-between px-4">
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-warm transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Éditeur
          </Link>
          <div className="flex items-center gap-2">
            <div className="h-9 w-9">
              <MascotArt className="h-full w-full" />
            </div>
            <span className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em]">
              Assistant
            </span>
          </div>
          <label className="flex items-center gap-1.5 text-xs text-muted-warm">
            <span className="hidden sm:inline">Moteur</span>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as AiProvider)}
              className="h-8 rounded-md border border-line bg-paper px-2 text-xs text-ink-soft focus:outline-none focus:ring-2 focus:ring-[#123fd6]/30"
            >
              {AI_PROVIDERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      {/* Fil de discussion */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[820px] px-4 py-6">
          {messages.length === 0 && !loading && (
            <div className="flex flex-col items-center gap-5 pt-10 text-center">
              <div className="h-28 w-28">
                <MascotArt className="mascot-float h-full w-full drop-shadow-xl" />
              </div>
              <div>
                <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em]">
                  Bonjour&nbsp;! Comment puis-je t&apos;aider&nbsp;?
                </h1>
                <p className="mt-1 text-sm text-ink-soft">
                  Moteur par défaut&nbsp;: Ollama (local, sans clé).
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs text-ink-soft transition-colors hover:border-[#123fd6]/40 hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <div className="mr-2 mt-0.5 h-8 w-8 shrink-0">
                    <MascotArt className="h-full w-full" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#123fd6] text-white"
                      : "border border-line bg-paper text-ink"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="mr-2 mt-0.5 h-8 w-8 shrink-0">
                  <MascotArt className="h-full w-full" />
                </div>
                <div className="rounded-2xl border border-line bg-paper px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-[#123fd6]" />
                </div>
              </div>
            )}
          </div>

          {error && (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
              {error} — vérifie qu&apos;Ollama tourne (
              <code>ollama serve</code>) ou choisis un autre moteur.
            </p>
          )}
        </div>
      </div>

      {/* Saisie */}
      <div className="border-t border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto max-w-[820px] px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Écris ton message…  (Entrée pour envoyer)"
              className="max-h-40 min-h-[44px] flex-1 resize-none rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#123fd6]/30"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#123fd6] text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              aria-label="Envoyer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
