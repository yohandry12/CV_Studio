// src/components/templates/AvantGardeTemplate.tsx
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import { Globe, Mail, Phone, MapPin, User } from "lucide-react";

// ─── CONFIGURATION PAR DÉFAUT (gris + jaune, façon studio créatif) ───
const DEFAULT_DESIGN = {
  colors: {
    primary: "#f5b81d", // jaune accent
    secondary: "#5f5f5f", // gris bandeau
    background: "#ffffff",
    text: "#404040",
  },
  typography: {
    headingFont: "font-sans",
    bodyFont: "font-sans",
    h1Size: 38,
    h2Size: 16,
    pSize: 9,
  },
  spacing: { sectionGap: 32, itemGap: 16 },
  layout: { leftColWidth: 48, skillsStyle: "points", showPhoto: true },
};

// En-tête de section : libellé gras espacé.
const SectionTitle = ({
  children,
  ink,
}: {
  children: React.ReactNode;
  ink: string;
}) => (
  <h3
    className="font-bold uppercase mb-5"
    style={{ color: ink, fontSize: 14, letterSpacing: "0.22em" }}
  >
    {children}
  </h3>
);

// Note à 6 points (rempli = jaune plein, vide = anneau jaune).
const DotRating = ({ niveau, color }: { niveau: number; color: string }) => {
  const filled = Math.max(0, Math.min(6, Math.round((niveau / 100) * 6)));
  return (
    <div className="flex gap-1.5 mt-2">
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="w-2.5 h-2.5 rounded-full"
          style={
            i < filled
              ? { backgroundColor: color }
              : { border: `1.5px solid ${color}` }
          }
        />
      ))}
    </div>
  );
};

export default function AvantGardeTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const accent = design.colors.primary;
  const gray = design.colors.secondary;
  const ink = design.colors.text;
  const bg = design.colors.background;

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const comps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());

  const prenom = cvData.prenom || "Prénom";
  const nom = cvData.nom || "Nom";

  const website = cvData.liensSociaux.find(
    (l) =>
      l.url.trim() &&
      (l.plateforme.toLowerCase().includes("site") ||
        l.plateforme.toLowerCase().includes("portfolio")),
  )?.url;

  const period = (d1: string, d2: string, actuel?: boolean) => {
    const a = fmtDate(d1).split(" ")[1] || fmtDate(d1) || "";
    const b = actuel ? "Présent" : fmtDate(d2).split(" ")[1] || fmtDate(d2) || "";
    return [a, b].filter(Boolean).join(" - ");
  };

  const contactRows = [
    website && { Icon: Globe, text: website.replace(/^https?:\/\//, "") },
    cvData.email && { Icon: Mail, text: cvData.email },
    cvData.telephone && { Icon: Phone, text: cvData.telephone },
    cvData.adresse && { Icon: MapPin, text: cvData.adresse },
  ].filter(Boolean) as { Icon: typeof Globe; text: string }[];

  return (
    <div
      className={`w-[794px] min-h-[1123px] relative overflow-hidden ${design.typography.bodyFont}`}
      style={{ backgroundColor: bg, color: ink }}
    >
      {/* ── BANDEAU GRIS ── */}
      <div
        className="relative w-full"
        style={{ height: 380, backgroundColor: gray }}
      >
        {/* Nom + poste */}
        <div style={{ position: "absolute", top: 64, left: 90, right: 90 }}>
          <h1
            className="leading-none"
            style={{ fontSize: 42, letterSpacing: "0.06em", color: "#ffffff" }}
          >
            <span style={{ fontWeight: 300 }}>{prenom.toUpperCase()} </span>
            <span style={{ fontWeight: 800 }}>{nom.toUpperCase()}</span>
          </h1>
          <p
            className="uppercase mt-2"
            style={{ color: accent, fontSize: 14, letterSpacing: "0.42em" }}
          >
            {cvData.posteVise || "Métier"}
          </p>
          <div
            className="mt-5"
            style={{ width: 56, height: 3, backgroundColor: "#ffffff" }}
          />
        </div>

        {/* Contacts (à droite) */}
        <div
          className="flex flex-col gap-3"
          style={{ position: "absolute", top: 168, left: 470, right: 70 }}
        >
          {contactRows.map(({ Icon, text }, i) => (
            <div key={i} className="flex items-center gap-3">
              <span
                className="flex items-center justify-center rounded-full flex-shrink-0"
                style={{ width: 18, height: 18, backgroundColor: accent }}
              >
                <Icon className="w-2.5 h-2.5" style={{ color: gray }} />
              </span>
              <span
                className="truncate"
                style={{ color: "#ffffff", fontSize: 11.5 }}
              >
                {text}
              </span>
            </div>
          ))}
        </div>

        {/* Petit carré jaune (accent bord droit) */}
        <div
          style={{
            position: "absolute",
            right: 64,
            bottom: -18,
            width: 38,
            height: 38,
            backgroundColor: accent,
          }}
        />
      </div>

      {/* ── PHOTO (chevauche la limite gris/blanc) ── */}
      {design.layout.showPhoto && (
        <div
          className="overflow-hidden"
          style={{
            position: "absolute",
            left: 90,
            top: 215,
            width: 300,
            height: 300,
            backgroundColor: "#1c1c1c",
          }}
        >
          {cvData.photo ? (
            <Image
              src={cvData.photo}
              alt="Profil"
              fill
              className="object-cover grayscale"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-16 h-16 text-white/40" />
            </div>
          )}
        </div>
      )}

      {/* ── CORPS 2 COLONNES ── */}
      <div className="flex" style={{ paddingLeft: 90, paddingRight: 70 }}>
        {/* COLONNE GAUCHE */}
        <div
          style={{
            width: "47%",
            paddingTop: design.layout.showPhoto ? 156 : 48,
            paddingBottom: 56,
          }}
        >
          {forms.length > 0 && (
            <section style={{ marginBottom: design.spacing.sectionGap }}>
              <SectionTitle ink={ink}>Education</SectionTitle>
              <div className="flex flex-col" style={{ gap: 22 }}>
                {forms.map((f, i) => (
                  <div key={i}>
                    <p
                      className="font-bold uppercase"
                      style={{ color: ink, fontSize: 12, letterSpacing: "0.05em" }}
                    >
                      {f.diplome}
                    </p>
                    <p
                      className="italic mt-0.5"
                      style={{ color: accent, fontSize: 11 }}
                    >
                      {[f.etablissement, f.lieu, period(f.dateDebut, f.dateFin)]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                    {f.description && (
                      <p
                        className="mt-1.5 leading-relaxed"
                        style={{ color: "#6b6b6b", fontSize: 11 }}
                      >
                        {f.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {exps.length > 0 && (
            <section>
              <SectionTitle ink={ink}>Experience</SectionTitle>
              <div className="flex flex-col" style={{ gap: 22 }}>
                {exps.map((e, i) => (
                  <div key={i}>
                    <p
                      className="font-bold uppercase"
                      style={{ color: ink, fontSize: 12, letterSpacing: "0.05em" }}
                    >
                      {e.poste}
                    </p>
                    <p
                      className="italic mt-0.5"
                      style={{ color: accent, fontSize: 11 }}
                    >
                      {[e.entreprise, e.lieu, period(e.dateDebut, e.dateFin, e.actuel)]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                    <div
                      className="mt-1.5 leading-relaxed"
                      style={{ color: "#6b6b6b", fontSize: 11 }}
                    >
                      {e.description.split("\n").map((line, idx) => (
                        <p key={idx}>{line.replace(/^[-•]\s*/, "")}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* FILET VERTICAL JAUNE */}
        <div
          className="self-stretch"
          style={{ width: 1, backgroundColor: accent, margin: "156px 36px 56px" }}
        />

        {/* COLONNE DROITE */}
        <div
          className="flex-1"
          style={{ paddingTop: 40, paddingBottom: 56 }}
        >
          {cvData.objectif && (
            <section style={{ marginBottom: design.spacing.sectionGap }}>
              <SectionTitle ink={ink}>Profile</SectionTitle>
              <p
                className="leading-relaxed"
                style={{ color: "#6b6b6b", fontSize: 11 }}
              >
                {cvData.objectif}
              </p>
            </section>
          )}

          {comps.length > 0 && (
            <section style={{ marginBottom: design.spacing.sectionGap }}>
              <SectionTitle ink={ink}>Skills</SectionTitle>
              <div className="flex flex-col" style={{ gap: 16 }}>
                {comps.map((c, i) => (
                  <div key={i}>
                    <p
                      className="uppercase"
                      style={{ color: ink, fontSize: 11, letterSpacing: "0.08em" }}
                    >
                      {c.nom}
                    </p>
                    <DotRating niveau={c.niveau} color={accent} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {langs.length > 0 && (
            <section>
              <SectionTitle ink={ink}>Languages</SectionTitle>
              <div className="flex flex-col" style={{ gap: 14 }}>
                {langs.map((l, i) => (
                  <div key={i}>
                    <p
                      className="font-bold uppercase"
                      style={{ color: ink, fontSize: 11, letterSpacing: "0.08em" }}
                    >
                      {l.nom}
                    </p>
                    <p style={{ color: "#6b6b6b", fontSize: 11 }} className="mt-0.5">
                      {l.niveau}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
