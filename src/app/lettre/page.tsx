// src/app/lettre/page.tsx — Générateur de lettre de motivation IA.
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  Sparkles,
  Download,
  Copy,
  Check,
} from "lucide-react";
import { useCvStore } from "../../store/useCvStore";
import {
  callAiRefined,
  coverLetterPrompt,
  AI_PROVIDERS,
  type AiProvider,
} from "../../lib/ai/aiClient";
import { generateLetterPdf } from "../../lib/letterPdf";

const TONS = [
  "professionnel et chaleureux",
  "formel et institutionnel",
  "dynamique et enthousiaste",
  "sobre et direct",
];

export default function LettrePage() {
  const { cvData } = useCvStore();
  const [job, setJob] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [ville, setVille] = useState("");
  const [ton, setTon] = useState(TONS[0]);
  const [provider, setProvider] = useState<AiProvider>("ollama");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [letter, setLetter] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!job.trim()) {
      setError("Colle d'abord l'offre d'emploi.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const { system, prompt } = coverLetterPrompt(cvData, job, {
        entreprise,
        ton,
      });
      setLetter(await callAiRefined({ provider, system, prompt }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur IA.");
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line bg-paper/85 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto max-w-[1100px] px-5 h-14 flex items-center justify-between">
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-warm hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Retour à l&apos;éditeur
          </Link>
          <span className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em]">
            Lettre de motivation
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-5 py-10 md:py-14">
        <div className="max-w-[44rem]">
          <h1
            className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.03em] leading-[1.02]"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
          >
            Une lettre adaptée à ton CV et à l&apos;offre
          </h1>
          <p className="mt-4 text-ink-soft leading-relaxed max-w-[60ch]">
            L&apos;IA s&apos;appuie uniquement sur les faits de ton CV et sur
            l&apos;offre que tu colles. Elle n&apos;invente ni diplôme ni
            expérience. Tu peux ensuite éditer le texte et l&apos;exporter en
            PDF.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {/* Entrées */}
          <section className="rounded-2xl border border-line bg-paper p-5 space-y-4">
            <div>
              <label className="text-sm font-semibold text-ink">
                Offre d&apos;emploi
              </label>
              <textarea
                value={job}
                onChange={(e) => setJob(e.target.value)}
                placeholder="Colle ici le texte complet de l'annonce…"
                className="mt-1.5 w-full min-h-[180px] rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-violet/30"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-ink-soft">
                  Entreprise
                </label>
                <input
                  value={entreprise}
                  onChange={(e) => setEntreprise(e.target.value)}
                  placeholder="ex: Santa Lucia"
                  className="mt-1 w-full h-9 rounded-lg border border-line bg-canvas px-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet/30"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-ink-soft">
                  Ville (lieu)
                </label>
                <input
                  value={ville}
                  onChange={(e) => setVille(e.target.value)}
                  placeholder="ex: Yaoundé"
                  className="mt-1 w-full h-9 rounded-lg border border-line bg-canvas px-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-ink-soft">Ton</label>
                <select
                  value={ton}
                  onChange={(e) => setTon(e.target.value)}
                  className="mt-1 w-full h-9 rounded-lg border border-line bg-canvas px-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet/30"
                >
                  {TONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-ink-soft">
                  Moteur IA
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value as AiProvider)}
                  className="mt-1 w-full h-9 rounded-lg border border-line bg-canvas px-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet/30"
                >
                  {AI_PROVIDERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-ink text-paper text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {loading ? "Rédaction…" : "Générer la lettre"}
            </button>
          </section>

          {/* Résultat éditable */}
          <section className="rounded-2xl border border-line bg-paper p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-ink">Lettre</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={copy}
                  disabled={!letter}
                  className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md border border-line text-xs text-ink-soft hover:bg-surface disabled:opacity-50"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-violet" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copié" : "Copier"}
                </button>
                <button
                  onClick={() =>
                    generateLetterPdf(cvData, letter, { entreprise, ville })
                  }
                  disabled={!letter}
                  className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md bg-violet text-white text-xs font-medium hover:opacity-90 disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" /> PDF
                </button>
              </div>
            </div>
            <textarea
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              placeholder="La lettre générée apparaîtra ici. Tu pourras l'éditer avant export."
              className="flex-1 min-h-[420px] w-full rounded-lg border border-line bg-canvas px-4 py-3 text-sm leading-relaxed text-ink focus:outline-none focus:ring-2 focus:ring-violet/30 whitespace-pre-wrap"
            />
          </section>
        </div>
      </main>
    </div>
  );
}
