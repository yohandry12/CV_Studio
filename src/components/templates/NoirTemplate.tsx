// src/components/templates/NoirTemplate.tsx
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import { MapPin, Phone, Mail, Globe, User } from "lucide-react";

const DEFAULT_DESIGN = {
  colors: {
    primary: "#2f6bff",
    secondary: "#ffffff",
    background: "#0a0a0a",
    text: "#e6e6e6",
  },
  typography: {
    headingFont: "font-sans",
    bodyFont: "font-sans",
    h1Size: 40,
    h2Size: 16,
    pSize: 9,
  },
  spacing: { sectionGap: 18, itemGap: 14 },
  layout: { leftColWidth: 50, skillsStyle: "points", showPhoto: true },
};

// Composants déclarés hors du rendu (sinon React les recrée à chaque rendu).
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2
    className="font-bold uppercase mb-4"
    style={{ color: "#ffffff", fontSize: 22, letterSpacing: "0.04em" }}
  >
    {children}
  </h2>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span
    className="inline-flex items-center rounded-full px-3 py-1.5 font-medium"
    style={{ backgroundColor: "#1d1d1d", color: "#f0f0f0", fontSize: 10.5 }}
  >
    {children}
  </span>
);

export default function NoirTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const blue = design.colors.primary;
  const bg = design.colors.background;
  const ink = design.colors.text;

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const comps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());
  const socials = cvData.liensSociaux.filter((l) => l.url.trim());
  const portfolio = socials.find(
    (l) =>
      l.plateforme.toLowerCase().includes("site") ||
      l.plateforme.toLowerCase().includes("portfolio"),
  );
  const interests = cvData.loisirs
    ? cvData.loisirs.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const period = (d1: string, d2: string, actuel?: boolean) => {
    const a = fmtDate(d1) || "";
    const b = actuel ? "Présent" : fmtDate(d2) || "";
    return [a, b].filter(Boolean).join(" → ");
  };

  return (
    <div
      className={`w-[794px] min-h-[1123px] ${design.typography.bodyFont}`}
      style={{ backgroundColor: bg, color: ink, padding: 26 }}
    >
      {/* ── EN-TÊTE : cartes ── */}
      <div className="flex gap-3" style={{ height: 150 }}>
        {/* Photo (carte bleue) */}
        <div
          className="rounded-2xl overflow-hidden flex-shrink-0"
          style={{ width: 150, height: 150, backgroundColor: blue }}
        >
          {cvData.photo ? (
            <Image
              src={cvData.photo}
              alt="Profil"
              width={150}
              height={150}
              className="w-full h-full object-cover"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-14 h-14 text-white/70" />
            </div>
          )}
        </div>

        {/* Titre (carte blanche) */}
        <div className="flex-1 rounded-2xl flex flex-col justify-center px-7 bg-white">
          <h1
            className="font-extrabold uppercase leading-[0.98]"
            style={{ color: "#0a0a0a", fontSize: 30, letterSpacing: "-0.01em" }}
          >
            {cvData.posteVise || "Votre métier"}
          </h1>
          {cvData.objectif && (
            <p
              className="mt-2 line-clamp-2"
              style={{ color: "#6b7280", fontSize: 11 }}
            >
              {cvData.objectif.split(".")[0]}.
            </p>
          )}
        </div>

        {/* Portfolio (carte bleu clair) */}
        <div
          className="rounded-2xl flex flex-col justify-center px-5 flex-shrink-0"
          style={{ width: 190, backgroundColor: "#dbe7ff" }}
        >
          <span
            className="uppercase font-semibold"
            style={{ color: "#0a0a0a", fontSize: 9, letterSpacing: "0.2em" }}
          >
            Portfolio
          </span>
          <span
            className="font-extrabold truncate"
            style={{ color: blue, fontSize: 18 }}
          >
            {portfolio ? portfolio.url.replace(/^https?:\/\//, "") : "Portfolio"}
          </span>
        </div>
      </div>

      {/* ── NOM ── */}
      <h1
        className="font-extrabold uppercase mt-7"
        style={{
          color: "#ffffff",
          fontSize: design.typography.h1Size,
          letterSpacing: "0.01em",
        }}
      >
        {cvData.prenom} {cvData.nom}
      </h1>

      {/* ── CONTACT + SOCIAUX (pastilles) ── */}
      <div className="flex flex-wrap gap-2 mt-4">
        {cvData.adresse && (
          <Pill>
            <MapPin className="w-3 h-3 mr-1.5" style={{ color: blue }} />
            {cvData.adresse}
          </Pill>
        )}
        {cvData.telephone && (
          <Pill>
            <Phone className="w-3 h-3 mr-1.5" style={{ color: blue }} />
            {cvData.telephone}
          </Pill>
        )}
        {cvData.email && (
          <Pill>
            <Mail className="w-3 h-3 mr-1.5" style={{ color: blue }} />
            {cvData.email}
          </Pill>
        )}
        {socials.map((s, i) => (
          <Pill key={i}>
            <Globe className="w-3 h-3 mr-1.5" style={{ color: blue }} />
            {s.plateforme}
          </Pill>
        ))}
      </div>

      {/* ── CORPS : 2 colonnes ── */}
      <div className="flex gap-4 mt-7">
        {/* COLONNE GAUCHE */}
        <div
          className="flex flex-col"
          style={{ width: `${design.layout.leftColWidth}%`, gap: 14 }}
        >
          {/* Profile (carte bleue) */}
          {cvData.objectif && (
            <div className="rounded-2xl p-6" style={{ backgroundColor: blue }}>
              <h2
                className="font-bold uppercase mb-3"
                style={{ color: "#fff", fontSize: 22 }}
              >
                Profile
              </h2>
              <p
                className="leading-relaxed"
                style={{ color: "rgba(255,255,255,0.92)", fontSize: 11 }}
              >
                {cvData.objectif}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {exps.length > 0 && (
            <div>
              <SectionTitle>Work Experience</SectionTitle>
              <div className="flex flex-col gap-3">
                {exps.map((e, i) => (
                  <div key={i} className="rounded-2xl p-5 bg-white">
                    <p
                      className="font-bold uppercase"
                      style={{ color: "#0a0a0a", fontSize: 13 }}
                    >
                      {e.poste}
                    </p>
                    <p
                      className="uppercase font-semibold mt-0.5"
                      style={{
                        color: blue,
                        fontSize: 9,
                        letterSpacing: "0.06em",
                      }}
                    >
                      {e.entreprise}
                      {e.lieu ? ` — ${e.lieu}` : ""}
                    </p>
                    <p style={{ color: "#9ca3af", fontSize: 9 }}>
                      {period(e.dateDebut, e.dateFin, e.actuel)}
                    </p>
                    <div
                      className="mt-2 leading-relaxed"
                      style={{ color: "#4b5563", fontSize: 10.5 }}
                    >
                      {e.description.split("\n").map((line, idx) => (
                        <p key={idx}>{line.replace(/^[-•]\s*/, "")}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {forms.length > 0 && (
            <div>
              <SectionTitle>Education</SectionTitle>
              <div className="flex flex-col gap-3">
                {forms.map((f, i) => (
                  <div key={i} className="rounded-2xl p-5 bg-white">
                    <p
                      className="font-bold uppercase"
                      style={{ color: "#0a0a0a", fontSize: 13 }}
                    >
                      {f.etablissement}
                    </p>
                    <p
                      className="uppercase font-semibold mt-0.5"
                      style={{
                        color: blue,
                        fontSize: 9,
                        letterSpacing: "0.06em",
                      }}
                    >
                      {f.diplome}
                    </p>
                    <p style={{ color: "#9ca3af", fontSize: 9 }}>
                      {period(f.dateDebut, f.dateFin)}
                    </p>
                    {f.description && (
                      <p
                        className="mt-2 leading-relaxed"
                        style={{ color: "#4b5563", fontSize: 10.5 }}
                      >
                        {f.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* COLONNE DROITE */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Skills */}
          {comps.length > 0 && (
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: "#141414",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <SectionTitle>Skills</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {comps.map((c, i) => (
                  <Pill key={i}>{c.nom}</Pill>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {langs.length > 0 && (
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: "#141414",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <SectionTitle>Languages</SectionTitle>
              <div className="flex flex-col gap-3">
                {langs.map((l, i) => (
                  <div key={i}>
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 font-semibold"
                      style={{
                        backgroundColor: blue,
                        color: "#fff",
                        fontSize: 10.5,
                      }}
                    >
                      {l.nom}
                    </span>
                    <p
                      className="mt-1.5"
                      style={{ color: "#9ca3af", fontSize: 10.5 }}
                    >
                      {l.niveau}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interests */}
          {interests.length > 0 && (
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: "#141414",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <SectionTitle>Interests</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {interests.map((it, i) => (
                  <Pill key={i}>{it}</Pill>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
