// src/app/ats/page.tsx — Vérification ATS du CV.
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { useCvStore } from "../../store/useCvStore";
import { extractPdfText } from "../../lib/pdfText";
import { extractDocxText, isDocx } from "../../lib/docxText";
import { analyzeAts, type AtsReport, type Severity } from "../../lib/ats";
import {
  callAiRefined,
  keywordSuggestionsPrompt,
  AI_PROVIDERS,
  type AiProvider,
} from "../../lib/ai/aiClient";
import { Sparkles } from "lucide-react";

const TIER: Record<
  AtsReport["tier"],
  { color: string; Icon: typeof CheckCircle2 }
> = {
  ready: { color: "#00a63e", Icon: ShieldCheck },
  ok: { color: "#4ad5e8", Icon: CheckCircle2 },
  risky: { color: "#ff9147", Icon: AlertTriangle },
  reject: { color: "#ee5968", Icon: XCircle },
};

const SEV: Record<Severity, { label: string; color: string; bg: string }> = {
  critical: { label: "Bloquant", color: "#b3243a", bg: "#fde8eb" },
  high: { label: "Important", color: "#b5511f", bg: "#fbeede" },
  medium: { label: "Moyen", color: "#7a5b00", bg: "#fbf3d8" },
  low: { label: "Mineur", color: "#43423e", bg: "#edeae4" },
};

function ScoreRing({ score, color }: { score: number; color: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const off = c - (score / 100) * c;
  return (
    <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
      <circle
        cx="66"
        cy="66"
        r={r}
        fill="none"
        stroke="var(--line)"
        strokeWidth="11"
      />
      <circle
        cx="66"
        cy="66"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={off}
        transform="rotate(-90 66 66)"
        style={{
          transition: "stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1)",
        }}
      />
      <text
        x="66"
        y="62"
        textAnchor="middle"
        fontSize="34"
        fontWeight="700"
        fill="var(--ink)"
        fontFamily="var(--font-display)"
      >
        {score}
      </text>
      <text
        x="66"
        y="84"
        textAnchor="middle"
        fontSize="12"
        fill="var(--muted-warm)"
      >
        / 100
      </text>
    </svg>
  );
}

export default function AtsPage() {
  const { cvData } = useCvStore();
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<AtsReport | null>(null);
  const [aiProvider, setAiProvider] = useState<AiProvider>("ollama");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiText, setAiText] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const runAi = async () => {
    if (!report) return;
    setAiLoading(true);
    setAiError(null);
    setAiText(null);
    try {
      const missing = report.missingKeywords.length
        ? report.missingKeywords
        : report.matchedKeywords;
      const { system, prompt } = keywordSuggestionsPrompt(cvData, missing);
      setAiText(await callAiRefined({ provider: aiProvider, system, prompt }));
    } catch (e) {
      setAiError(e instanceof Error ? e.message : "Erreur IA.");
    } finally {
      setAiLoading(false);
    }
  };

  const run = async () => {
    setLoading(true);
    setError(null);
    let pdfText: string | null = null;
    try {
      if (file) {
        try {
          pdfText = isDocx(file)
            ? await extractDocxText(file)
            : await extractPdfText(file);
        } catch {
          pdfText = "";
          setError(
            "Lecture du fichier impossible (protégé ou corrompu). L'analyse continue sur le contenu du CV.",
          );
        }
      }
      setReport(analyzeAts({ cvData, pdfText, jobDescription: jd }));
    } finally {
      setLoading(false);
    }
  };

  const tier = report ? TIER[report.tier] : null;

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
            Vérification ATS
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-5 py-10 md:py-14">
        <div className="max-w-[44rem]">
          <h1
            className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.03em] leading-[1.02]"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
          >
            Ton CV passe-t-il les robots de recrutement ?
          </h1>
          <p className="mt-4 text-ink-soft leading-relaxed max-w-[60ch]">
            On analyse ton CV selon les mêmes critères que les ATS des grandes
            entreprises (Workday, Taleo, Greenhouse) : lecture machine,
            coordonnées, sections, mots-clés de l&apos;offre, format et dates.
          </p>
        </div>

        {/* Contrôles */}
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-paper p-5">
            <h2 className="text-sm font-semibold text-ink">
              Ton fichier (test de lecture machine)
            </h2>
            <p className="mt-1 text-xs text-ink-soft">
              Optionnel mais recommandé : on lit ton PDF ou Word (.docx) comme un
              vrai ATS.
            </p>
            <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-surface/50 px-4 py-3 text-sm hover:border-violet/50 transition-colors">
              <Upload className="h-4 w-4 text-violet shrink-0" />
              <span className="text-ink-soft truncate">
                {file ? file.name : "Choisir un fichier PDF ou Word (.docx)"}
              </span>
              <input
                type="file"
                accept="application/pdf,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>

          <div className="rounded-2xl border border-line bg-paper p-5">
            <h2 className="text-sm font-semibold text-ink">
              Description du poste visé
            </h2>
            <p className="mt-1 text-xs text-ink-soft">
              Colle l&apos;offre : matching mots-clés strict, comme le ranking
              ATS.
            </p>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              rows={4}
              placeholder="Colle ici la description du poste…"
              className="mt-3 w-full resize-y rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted-warm focus:outline-none focus:ring-1 focus:ring-violet"
            />
          </div>
        </section>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            onClick={run}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldCheck className="h-4 w-4" />
            )}
            {loading ? "Analyse en cours…" : "Analyser mon CV"}
          </button>
          <span className="text-xs text-muted-warm">
            Analyse 100% locale, ton CV ne quitte pas ton navigateur.
          </span>
        </div>

        {error && <p className="mt-4 text-sm text-[#b5511f]">{error}</p>}

        {/* Rapport */}
        {report && tier && (
          <section className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="rounded-3xl border border-line bg-paper p-6 md:p-8">
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <ScoreRing score={report.score} color={tier.color} />
                <div className="flex-1 text-center sm:text-left">
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
                    style={{
                      color: tier.color,
                      backgroundColor: `${tier.color}1a`,
                    }}
                  >
                    <tier.Icon className="h-4 w-4" />
                    {report.verdict}
                  </div>
                  <p className="mt-3 text-ink-soft leading-relaxed max-w-[52ch]">
                    {report.summary}
                  </p>
                  {!report.usedPdf && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-warm">
                      <FileText className="h-3.5 w-3.5" />
                      Aucun PDF testé : téléverse ton PDF pour le score de
                      parsabilité réel.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Catégories */}
            <div className="mt-6 grid gap-4">
              {report.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-line bg-paper p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-ink">
                      {cat.label}
                      {cat.status === "skipped" && (
                        <span className="ml-2 text-xs font-normal text-muted-warm">
                          (non testé)
                        </span>
                      )}
                    </h3>
                    <span className="text-sm font-semibold tabular-nums text-ink">
                      {cat.status === "skipped" ? "—" : `${cat.score}/100`}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full transition-[width] duration-700"
                      style={{
                        width: `${cat.status === "skipped" ? 0 : cat.score}%`,
                        backgroundColor:
                          cat.score >= 80
                            ? "#00a63e"
                            : cat.score >= 60
                              ? "#ff9147"
                              : "#ee5968",
                      }}
                    />
                  </div>
                  {cat.issues.length > 0 && (
                    <ul className="mt-4 space-y-3">
                      {cat.issues.map((iss, i) => (
                        <li key={i} className="flex gap-3">
                          <span
                            className="mt-0.5 inline-flex h-5 shrink-0 items-center rounded-full px-2 text-[10px] font-bold uppercase tracking-wide"
                            style={{
                              color: SEV[iss.severity].color,
                              backgroundColor: SEV[iss.severity].bg,
                            }}
                          >
                            {SEV[iss.severity].label}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm text-ink">{iss.message}</p>
                            <p className="mt-0.5 text-xs text-ink-soft">
                              → {iss.fix}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Mots-clés */}
            {(report.matchedKeywords.length > 0 ||
              report.missingKeywords.length > 0) && (
              <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
                <h3 className="text-sm font-semibold text-ink">
                  Mots-clés de l&apos;offre
                </h3>
                {report.matchedKeywords.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-mint">
                      Présents ({report.matchedKeywords.length})
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {report.matchedKeywords.map((k) => (
                        <span
                          key={k}
                          className="rounded-full bg-[#e7f4ea] px-2.5 py-1 text-xs text-[#0a7a33]"
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {report.missingKeywords.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-medium text-coral">
                      Manquants ({report.missingKeywords.length})
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {report.missingKeywords.map((k) => (
                        <span
                          key={k}
                          className="rounded-full bg-[#fde8eb] px-2.5 py-1 text-xs text-[#b3243a]"
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Assistant IA */}
            <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet" />
                  <h3 className="text-sm font-semibold text-ink">
                    Assistant IA
                  </h3>
                </div>
                <select
                  value={aiProvider}
                  onChange={(e) => setAiProvider(e.target.value as AiProvider)}
                  className="h-9 rounded-lg border border-line bg-paper px-3 text-sm text-ink focus:outline-none focus:ring-1 focus:ring-violet"
                >
                  {AI_PROVIDERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={runAi}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-violet px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  {aiLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  {aiLoading
                    ? "Génération…"
                    : "Suggérer des formulations (mots-clés)"}
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-warm">
                Propose des puces honnêtes intégrant les mots-clés manquants de
                l&apos;offre. Nécessite une clé API serveur ({aiProvider}).
              </p>
              {aiError && (
                <p className="mt-3 text-sm text-[#b3243a]">{aiError}</p>
              )}
              {aiText && (
                <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-surface p-4 text-sm text-ink font-sans leading-relaxed">
                  {aiText}
                </pre>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/editor"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Corriger mon CV
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
