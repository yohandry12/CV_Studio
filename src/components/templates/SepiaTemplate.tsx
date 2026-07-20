// src/components/templates/SepiaTemplate.tsx
// Modèle « Sépia » — inspiré d'une maquette brun/beige : fond charbon-brun,
// colonne centrale beige avec photo en arche, badge "À propos" sombre,
// compétences en étoiles à gauche, expériences à droite.
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import { Phone, Mail, Globe, MapPin, User } from "lucide-react";

const DEFAULT_DESIGN = {
  colors: {
    primary: "#e3c396", // colonne centrale beige
    secondary: "#4a4238", // brun charbon
    background: "#4a4238",
    text: "#efe9df",
  },
  typography: {
    headingFont: "font-sans",
    bodyFont: "font-sans",
    h1Size: 28,
    h2Size: 13,
    pSize: 9,
  },
  spacing: { sectionGap: 22, itemGap: 14 },
  layout: { leftColWidth: 27, skillsStyle: "etoiles", showPhoto: true },
};

type DesignConfig = typeof DEFAULT_DESIGN;

// Titre de section sur les colonnes brunes : petit trait beige + label espacé.
const SideTitle = ({
  title,
  design,
}: {
  title: string;
  design: DesignConfig;
}) => (
  <div className="mb-3">
    <p
      className={`${design.typography.headingFont} font-bold uppercase tracking-[0.28em]`}
      style={{ fontSize: design.typography.h2Size - 3, color: design.colors.primary }}
    >
      {title}
    </p>
    <div
      className="mt-1.5 h-[2px] w-7"
      style={{ background: design.colors.primary }}
    />
  </div>
);

const Stars = ({
  niveau,
  color,
  dim,
}: {
  niveau: number;
  color: string;
  dim: string;
}) => {
  const active = Math.round((niveau / 100) * 5);
  return (
    <div className="flex gap-[3px]">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          style={{
            color: i < active ? color : dim,
            fontSize: "11px",
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default function SepiaTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const beige = design.colors.primary;
  const brun = design.colors.secondary;
  const clair = design.colors.text;
  const sombre = "#332c24"; // encore plus sombre que le brun (badges, texte sur beige)
  const clairDoux = "#c9c2b6"; // texte secondaire sur brun

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const comps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());
  const refs = cvData.references.filter((r) => r.nom.trim());
  const loisirs = cvData.loisirs
    ? cvData.loisirs.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6)
    : [];

  const levelToPercent = (niveau: string) =>
    ({
      Débutant: 20,
      Élémentaire: 35,
      Intermédiaire: 55,
      Avancé: 75,
      Courant: 88,
      Bilingue: 100,
    })[niveau] ?? 50;

  const yearOf = (d: string) => (d ? d.split("-")[0] : "");

  const ps = design.typography.pSize;
  const centerW = 100 - design.layout.leftColWidth - 33;

  return (
    <div
      className={`w-[794px] min-h-[1123px] flex ${design.typography.bodyFont}`}
      style={{ backgroundColor: brun }}
    >
      {/* ── COLONNE GAUCHE (brun) : contact / formations / compétences / langues ── */}
      <div
        className="flex flex-col px-6 pt-12 pb-8"
        style={{ width: `${design.layout.leftColWidth}%`, gap: design.spacing.sectionGap }}
      >
        <div>
          <SideTitle title="Contact" design={design} />
          <div className="flex flex-col gap-2">
            {cvData.telephone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 flex-shrink-0" style={{ color: beige }} />
                <span style={{ fontSize: ps, color: clairDoux }}>{cvData.telephone}</span>
              </div>
            )}
            {cvData.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3 flex-shrink-0" style={{ color: beige }} />
                <span className="break-all" style={{ fontSize: ps, color: clairDoux }}>
                  {cvData.email}
                </span>
              </div>
            )}
            {cvData.adresse && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3 flex-shrink-0" style={{ color: beige }} />
                <span style={{ fontSize: ps, color: clairDoux }}>{cvData.adresse}</span>
              </div>
            )}
            {cvData.liensSociaux
              .filter((l) => l.url.trim())
              .slice(0, 2)
              .map((l, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Globe className="w-3 h-3 flex-shrink-0" style={{ color: beige }} />
                  <span className="break-all" style={{ fontSize: ps, color: clairDoux }}>
                    {l.url}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {forms.length > 0 && (
          <div>
            <SideTitle title="Formation" design={design} />
            <div className="flex flex-col" style={{ gap: design.spacing.itemGap - 2 }}>
              {forms.map((f, i) => (
                <div key={i}>
                  <p
                    className="font-bold tracking-wider"
                    style={{ fontSize: ps, color: beige }}
                  >
                    {yearOf(f.dateDebut)}
                    {yearOf(f.dateFin) ? ` – ${yearOf(f.dateFin)}` : ""}
                  </p>
                  <p
                    className={`${design.typography.headingFont} font-semibold mt-0.5`}
                    style={{ fontSize: ps + 0.5, color: clair }}
                  >
                    {f.diplome}
                  </p>
                  <p style={{ fontSize: ps - 0.5, color: clairDoux }}>
                    {f.etablissement}
                    {f.lieu ? ` — ${f.lieu}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {comps.length > 0 && (
          <div>
            <SideTitle title="Compétences" design={design} />
            <div className="flex flex-col gap-2">
              {comps.map((c, i) => (
                <div key={i} className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: ps, color: clairDoux }}>{c.nom}</span>
                  <Stars niveau={c.niveau} color={beige} dim="#6b6155" />
                </div>
              ))}
            </div>
          </div>
        )}

        {langs.length > 0 && (
          <div>
            <SideTitle title="Langues" design={design} />
            <div className="flex flex-col gap-2.5">
              {langs.map((l, i) => (
                <div key={i}>
                  <span style={{ fontSize: ps, color: clairDoux }}>{l.nom}</span>
                  <div className="mt-1 h-[4px] w-full" style={{ background: "#6b6155" }}>
                    <div
                      className="h-full"
                      style={{
                        width: `${levelToPercent(l.niveau)}%`,
                        background: beige,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── COLONNE CENTRALE : bande beige en forme de dôme (arrondie en haut)
           qui descend jusqu'en bas de la page, posée directement sur le brun
           charbon du fond (même couleur que les colonnes latérales). ── */}
      <div
        className="flex flex-col items-center"
        style={{ width: `${centerW}%` }}
      >
        <div
          className="w-[86%] mt-[38px] flex-1 flex flex-col items-center pt-[18px] pb-10"
          style={{
            borderRadius: "999px 999px 0 0", // dôme en haut, file jusqu'en bas
            background: beige,
          }}
        >
          {design.layout.showPhoto && (
            <div
              className="w-[89%] aspect-square rounded-full overflow-hidden relative flex-shrink-0"
              style={{ background: "#d5b183" }}
            >
              {cvData.photo ? (
                <Image
                  src={cvData.photo}
                  alt="Profil"
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-20 h-20" style={{ color: brun }} />
                </div>
              )}
            </div>
          )}

          <h1
            className={`${design.typography.headingFont} font-extrabold uppercase tracking-[0.06em] text-center mt-8 px-3 leading-tight`}
            style={{ fontSize: design.typography.h1Size, color: sombre }}
          >
            {cvData.prenom || "Prénom"} {cvData.nom || "Nom"}
          </h1>
          <p
            className="uppercase tracking-[0.22em] mt-2 px-3 text-center"
            style={{ fontSize: ps + 1, color: "#7a6b52" }}
          >
            {cvData.posteVise || "Votre titre professionnel"}
          </p>

          {cvData.objectif && (
            <>
              <div
                className="mt-7 mb-4 px-8 py-[6px]"
                style={{ background: sombre }}
              >
                <span
                  className={`${design.typography.headingFont} font-bold uppercase tracking-[0.3em]`}
                  style={{ fontSize: design.typography.h2Size - 4, color: beige }}
                >
                  À propos
                </span>
              </div>
              <p
                className="text-center leading-[1.75] px-5"
                style={{ fontSize: ps + 0.5, color: "#4d4437" }}
              >
                {cvData.objectif}
              </p>
            </>
          )}

          {loisirs.length > 0 && (
            <>
              <div className="mt-8 mb-4 px-8 py-[6px]" style={{ background: sombre }}>
                <span
                  className={`${design.typography.headingFont} font-bold uppercase tracking-[0.3em]`}
                  style={{ fontSize: design.typography.h2Size - 4, color: beige }}
                >
                  Centres d&apos;intérêt
                </span>
              </div>
              <div className="flex flex-col gap-1.5 items-start self-stretch px-6">
                {loisirs.map((l, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span
                      className="w-[5px] h-[5px] rounded-full flex-shrink-0"
                      style={{ background: sombre }}
                    />
                    <span style={{ fontSize: ps + 0.5, color: "#4d4437" }}>{l}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── COLONNE DROITE (brun) : expériences par année + références ── */}
      <div
        className="flex flex-col px-6 pt-12 pb-8"
        style={{ width: "33%", gap: design.spacing.sectionGap }}
      >
        {exps.length > 0 && (
          <div>
            <SideTitle title="Expérience" design={design} />
            <div className="flex flex-col" style={{ gap: design.spacing.itemGap }}>
              {exps.map((e, i) => (
                <div key={i}>
                  <p
                    className="font-bold tracking-[0.15em]"
                    style={{ fontSize: ps + 1.5, color: beige }}
                  >
                    {fmtDate(e.dateDebut) || "—"}
                    {e.actuel
                      ? " – Présent"
                      : fmtDate(e.dateFin)
                        ? ` – ${fmtDate(e.dateFin)}`
                        : ""}
                  </p>
                  <p
                    className={`${design.typography.headingFont} font-semibold mt-1`}
                    style={{ fontSize: ps + 1, color: clair }}
                  >
                    {e.poste}
                  </p>
                  <p style={{ fontSize: ps - 0.5, color: clairDoux }}>
                    {e.entreprise}
                    {e.lieu ? ` — ${e.lieu}` : ""}
                  </p>
                  {e.description && (
                    <div className="mt-1.5 leading-[1.6]" style={{ fontSize: ps - 0.5, color: clairDoux }}>
                      {e.description.split("\n").map((line, idx) => (
                        <p key={idx} className="mb-0.5">
                          {line.replace(/^[-•]\s*/, "")}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {refs.length > 0 && (
          <div>
            <SideTitle title="Références" design={design} />
            <div className="flex flex-col gap-3">
              {refs.map((r, i) => (
                <div key={i}>
                  <p
                    className={`${design.typography.headingFont} font-semibold`}
                    style={{ fontSize: ps + 0.5, color: clair }}
                  >
                    {r.nom}
                  </p>
                  <p style={{ fontSize: ps - 0.5, color: clairDoux }}>
                    {r.poste}
                    {r.entreprise ? ` / ${r.entreprise}` : ""}
                  </p>
                  {r.telephone && (
                    <p style={{ fontSize: ps - 0.5, color: clairDoux }}>{r.telephone}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
