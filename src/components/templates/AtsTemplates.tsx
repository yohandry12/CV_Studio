// src/components/templates/AtsTemplates.tsx
// Trois templates MONO-COLONNE, optimisés ATS (texte réel, titres standard,
// fond blanc, ordre de lecture linéaire) avec une identité par métier :
// Développeur (mono), Pâtissier (serif centré), Demandeur d'emploi (sans).
"use client";

import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import type { CvData } from "../../types/cv";

type Variant = "dev" | "patissier" | "demandeur";

const LABELS: Record<
  Variant,
  {
    profil: string;
    skills: string;
    exp: string;
    edu: string;
    lang: string;
    interests: string;
    refs: string;
  }
> = {
  dev: {
    profil: "Profil",
    skills: "Compétences techniques",
    exp: "Expérience",
    edu: "Formation",
    lang: "Langues",
    interests: "Centres d'intérêt",
    refs: "Références",
  },
  patissier: {
    profil: "Profil",
    skills: "Savoir-faire",
    exp: "Expérience",
    edu: "Formation",
    lang: "Langues",
    interests: "Centres d'intérêt",
    refs: "Références",
  },
  demandeur: {
    profil: "Profil",
    skills: "Compétences",
    exp: "Expérience professionnelle",
    edu: "Formation",
    lang: "Langues",
    interests: "Centres d'intérêt",
    refs: "Références",
  },
};

function fmtPeriod(d1: string, d2: string, actuel?: boolean) {
  const a = fmtDate(d1) || "";
  const b = actuel ? "Présent" : fmtDate(d2) || "";
  return [a, b].filter(Boolean).join(" – ");
}

// Titre de section selon la variante (déclaré hors du composant : sinon React
// recrée le composant à chaque rendu).
function Heading({
  children,
  variant,
  accent,
  ink,
  headingClass,
}: {
  children: string;
  variant: Variant;
  accent: string;
  ink: string;
  headingClass: string;
}) {
  if (variant === "dev")
    return (
      <h2
        className={`${headingClass} uppercase font-bold mb-3`}
        style={{
          color: accent,
          fontSize: 12,
          letterSpacing: "0.12em",
          borderBottom: `1px solid ${accent}40`,
          paddingBottom: 4,
        }}
      >
        {children}
      </h2>
    );
  if (variant === "patissier")
    return (
      <div className="text-center mb-3">
        <h2
          className={`${headingClass} uppercase`}
          style={{ color: ink, fontSize: 15, letterSpacing: "0.28em" }}
        >
          {children}
        </h2>
        <div
          className="mx-auto mt-1.5"
          style={{ width: 36, height: 2, backgroundColor: accent }}
        />
      </div>
    );
  return (
    <h2
      className={`${headingClass} uppercase font-bold mb-3`}
      style={{
        color: ink,
        fontSize: 13,
        letterSpacing: "0.08em",
        borderBottom: `2px solid ${ink}`,
        paddingBottom: 3,
      }}
    >
      {children}
    </h2>
  );
}

function AtsBase({
  cv,
  variant,
}: {
  cv: CvData;
  variant: Variant;
}) {
  const design = cv.design;
  const accent = design.colors.primary;
  const ink = design.colors.text;
  const muted = "#6b7280";
  const headingClass =
    variant === "dev"
      ? "font-mono"
      : variant === "patissier"
        ? "font-serif"
        : "font-sans";
  const L = LABELS[variant];
  const centered = variant === "patissier";

  const exps = cv.experiences.filter((e) => e.poste.trim());
  const forms = cv.formations.filter((f) => f.diplome.trim());
  const comps = cv.competences.filter((c) => c.nom.trim());
  const langs = cv.langues.filter((l) => l.nom.trim());
  const refs = cv.references.filter((r) => r.nom.trim());
  const interests = cv.loisirs
    ? cv.loisirs.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const contact = [
    cv.email,
    cv.telephone,
    cv.adresse,
    ...cv.liensSociaux.filter((l) => l.url.trim()).map((l) => l.url.replace(/^https?:\/\//, "")),
  ].filter(Boolean);

  // Fabrique un titre de section (fonction simple, pas un composant en rendu).
  const H = (children: string) => (
    <Heading
      variant={variant}
      accent={accent}
      ink={ink}
      headingClass={headingClass}
    >
      {children}
    </Heading>
  );

  const sectionGap = design.spacing.sectionGap + 6;
  const pSize = design.typography.pSize + 1.5;

  return (
    <div
      className={`w-[794px] min-h-[1123px] ${design.typography.bodyFont}`}
      style={{ backgroundColor: "#ffffff", color: ink, padding: "56px 64px" }}
    >
      {/* ── EN-TÊTE ── */}
      <header className={centered ? "text-center" : "text-left"}>
        <h1
          className={`${headingClass} font-bold leading-tight`}
          style={{
            color: ink,
            fontSize: variant === "dev" ? 30 : 34,
            letterSpacing: variant === "patissier" ? "0.04em" : "-0.01em",
          }}
        >
          {variant === "dev"
            ? `${cv.prenom} ${cv.nom}`
            : `${cv.prenom} ${cv.nom}`.toUpperCase()}
        </h1>
        {cv.posteVise && (
          <p
            className={variant === "patissier" ? "italic mt-1" : "mt-1 font-medium"}
            style={{
              color: accent,
              fontSize: 14,
              letterSpacing: variant === "demandeur" ? "0.1em" : undefined,
              textTransform: variant === "demandeur" ? "uppercase" : undefined,
            }}
          >
            {variant === "dev" ? `// ${cv.posteVise}` : cv.posteVise}
          </p>
        )}
        {contact.length > 0 && (
          <p
            className="mt-3"
            style={{ color: muted, fontSize: pSize, lineHeight: 1.6 }}
          >
            {contact.join("  ·  ")}
          </p>
        )}
      </header>

      <div
        style={{ marginTop: sectionGap, height: 1, backgroundColor: "#e5e7eb" }}
      />

      {/* ── PROFIL ── */}
      {cv.objectif && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.profil)}
          <p
            className={centered ? "text-center mx-auto" : "text-justify"}
            style={{ color: ink, fontSize: pSize, lineHeight: 1.7, maxWidth: centered ? "60ch" : undefined }}
          >
            {cv.objectif}
          </p>
        </section>
      )}

      {/* ── COMPÉTENCES (texte, lisible ATS) ── */}
      {comps.length > 0 && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.skills)}
          <p
            className={centered ? "text-center" : ""}
            style={{ color: ink, fontSize: pSize, lineHeight: 1.8 }}
          >
            {comps.map((c) => c.nom).join("  ·  ")}
          </p>
        </section>
      )}

      {/* ── EXPÉRIENCE ── */}
      {exps.length > 0 && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.exp)}
          <div className="flex flex-col" style={{ gap: 16 }}>
            {exps.map((e, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline gap-4">
                  <span className="font-bold" style={{ color: ink, fontSize: pSize + 1 }}>
                    {e.poste}
                  </span>
                  <span style={{ color: muted, fontSize: pSize - 1, whiteSpace: "nowrap" }}>
                    {fmtPeriod(e.dateDebut, e.dateFin, e.actuel)}
                  </span>
                </div>
                <p style={{ color: accent, fontSize: pSize, fontWeight: 600 }}>
                  {[e.entreprise, e.lieu].filter(Boolean).join(", ")}
                </p>
                <div
                  className="mt-1"
                  style={{ color: "#374151", fontSize: pSize, lineHeight: 1.6 }}
                >
                  {e.description
                    .split("\n")
                    .filter((l) => l.trim())
                    .map((line, idx) => (
                      <p key={idx}>• {line.replace(/^[-•]\s*/, "")}</p>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── FORMATION ── */}
      {forms.length > 0 && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.edu)}
          <div className="flex flex-col" style={{ gap: 12 }}>
            {forms.map((f, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline gap-4">
                  <span className="font-bold" style={{ color: ink, fontSize: pSize + 1 }}>
                    {f.diplome}
                  </span>
                  <span style={{ color: muted, fontSize: pSize - 1, whiteSpace: "nowrap" }}>
                    {fmtPeriod(f.dateDebut, f.dateFin)}
                  </span>
                </div>
                <p style={{ color: accent, fontSize: pSize, fontWeight: 600 }}>
                  {[f.etablissement, f.lieu].filter(Boolean).join(", ")}
                </p>
                {f.description && (
                  <p className="mt-1" style={{ color: "#374151", fontSize: pSize, lineHeight: 1.6 }}>
                    {f.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── LANGUES ── */}
      {langs.length > 0 && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.lang)}
          <p className={centered ? "text-center" : ""} style={{ color: ink, fontSize: pSize, lineHeight: 1.7 }}>
            {langs.map((l) => `${l.nom} (${l.niveau})`).join("  ·  ")}
          </p>
        </section>
      )}

      {/* ── CENTRES D'INTÉRÊT ── */}
      {interests.length > 0 && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.interests)}
          <p className={centered ? "text-center" : ""} style={{ color: ink, fontSize: pSize }}>
            {interests.join("  ·  ")}
          </p>
        </section>
      )}

      {/* ── RÉFÉRENCES ── */}
      {refs.length > 0 && (
        <section style={{ marginTop: sectionGap }}>
          {H(L.refs)}
          <div className={`grid grid-cols-2 gap-4 ${centered ? "text-center" : ""}`}>
            {refs.map((r, i) => (
              <div key={i} style={{ fontSize: pSize, lineHeight: 1.5 }}>
                <p className="font-bold" style={{ color: ink }}>
                  {r.nom}
                </p>
                <p style={{ color: muted }}>
                  {[r.poste, r.entreprise].filter(Boolean).join(", ")}
                </p>
                <p style={{ color: muted }}>
                  {[r.telephone, r.email].filter(Boolean).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function DevTemplate({ cvData: prop }: TemplateStaticProps) {
  const cv = prop ?? useCvStore().cvData;
  return <AtsBase cv={cv} variant="dev" />;
}
export function PatissierTemplate({ cvData: prop }: TemplateStaticProps) {
  const cv = prop ?? useCvStore().cvData;
  return <AtsBase cv={cv} variant="patissier" />;
}
export function DemandeurTemplate({ cvData: prop }: TemplateStaticProps) {
  const cv = prop ?? useCvStore().cvData;
  return <AtsBase cv={cv} variant="demandeur" />;
}
