// src/components/mascot/ChatPanel.tsx
// Fenêtre de chat flottante, ouverte SUR LA MÊME PAGE (overlay), sans navigation.
// La mascotte la montre/cache. Le chatbot s'appuie sur le CV réel (toutes les
// sections) et utilise Ollama par défaut.
"use client";

import { useEffect, useRef, useState } from "react";
import { X, Send, Loader2 } from "lucide-react";
import {
  callAi,
  AI_PROVIDERS,
  type AiProvider,
} from "../../lib/ai/aiClient";
import { useCvStore } from "../../store/useCvStore";
import type { CvData } from "../../types/cv";
import MascotArt from "./MascotArt";

type Role = "user" | "assistant";
interface Msg {
  role: Role;
  content: string;
}

const CHAT_SYSTEM =
  "Tu es l'assistant de CV Studio, un robot sympathique et serviable. Tu réponds en français, de façon claire, concise et chaleureuse. Tu accompagnes l'utilisateur sur TOUTES les parties de son CV : objectif/profil, poste visé, expériences, formations, compétences, langues, loisirs, et la lettre de motivation. Tu donnes des conseils concrets et actionnables pour perfectionner chaque section (verbes d'action, résultats chiffrés, mots-clés ATS, clarté, orthographe). Tu t'appuies sur le CV réel de l'utilisateur fourni ci-dessous ; tu n'inventes jamais de faits, tu proposes des reformulations à partir de ce qui existe. Français irréprochable, phrases courtes.";

const SUGGESTIONS = [
  "Améliore mes expériences",
  "Reformule mon objectif",
  "Compétences à ajouter ?",
  "Mots-clés ATS manquants ?",
];

// Résumé du CV en cours (toutes sections) → contexte pour le modèle.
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
  const body = lines.join("\n").slice(0, 3000);
  return `=== CV ACTUEL DE L'UTILISATEUR ===\n${body}\n=== FIN DU CV ===`;
}

function buildPrompt(history: Msg[]): string {
  const lines = history.map(
    (m) => `${m.role === "user" ? "Utilisateur" : "Assistant"}: ${m.content}`,
  );
  return `${lines.join("\n\n")}\n\nAssistant:`;
}

export default function ChatPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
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

  if (!open) return null;

  return (
    <div
      className="fixed bottom-[120px] right-4 z-[61] flex w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300"
      style={{ height: "min(560px, 72vh)" }}
      role="dialog"
      aria-label="Assistant CV"
    >
      {/* En-tête */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-[#123fd6] px-3 py-2.5 text-white">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8">
            <MascotArt className="h-full w-full ring-2 ring-white/60" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Assistant CV</p>
            <p className="text-[10px] opacity-80">Sur tout ton CV</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as AiProvider)}
            title="Moteur IA"
            className="h-7 max-w-[120px] rounded-md border border-white/30 bg-white/15 px-1.5 text-[11px] text-white focus:outline-none [&>option]:text-ink"
          >
            {AI_PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto bg-canvas px-3 py-3">
        {messages.length === 0 && !loading && (
          <div className="flex flex-col items-center gap-3 pt-4 text-center">
            <div className="h-16 w-16">
              <MascotArt className="mascot-float h-full w-full" />
            </div>
            <p className="text-sm font-medium text-ink">
              Bonjour&nbsp;! Comment puis-je t&apos;aider&nbsp;?
            </p>
            <p className="text-[11px] text-ink-soft">
              Moteur par défaut&nbsp;: Ollama (local).
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] text-ink-soft transition-colors hover:border-[#123fd6]/40 hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <div className="mr-1.5 mt-0.5 h-6 w-6 shrink-0">
                  <MascotArt className="h-full w-full" />
                </div>
              )}
              <div
                className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-[13px] leading-relaxed ${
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
              <div className="mr-1.5 mt-0.5 h-6 w-6 shrink-0">
                <MascotArt className="h-full w-full" />
              </div>
              <div className="rounded-2xl border border-line bg-paper px-3 py-2.5">
                <Loader2 className="h-4 w-4 animate-spin text-[#123fd6]" />
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-2.5 py-2 text-[11px] text-red-600">
            {error} — vérifie qu&apos;Ollama tourne (<code>ollama serve</code>).
          </p>
        )}
      </div>

      {/* Saisie */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-end gap-2 border-t border-line bg-paper px-2.5 py-2"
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
          placeholder="Écris ton message…"
          className="max-h-28 min-h-[40px] flex-1 resize-none rounded-lg border border-line bg-canvas px-3 py-2 text-[13px] text-ink focus:outline-none focus:ring-2 focus:ring-[#123fd6]/30"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123fd6] text-white transition-opacity hover:opacity-90 disabled:opacity-50"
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
  );
}
