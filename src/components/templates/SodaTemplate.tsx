// src/components/templates/SodaTemplate.tsx
// Modèle « Soda » — inspiré d'une maquette fraîche et colorée : blobs
// dégradés orange→mauve (haut-gauche, porte la photo ronde) et bleu
// (bas-droit), nom turquoise, bandeaux de titres orange, compétences en
// pastilles turquoise, expériences en timeline à cercles.
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import { Phone, Mail, Home, Globe, User } from "lucide-react";

const DEFAULT_DESIGN = {
  colors: {
    primary: "#e8663c", // bandeaux orange
    secondary: "#35b8b2", // turquoise (nom, pastilles, timeline)
    background: "#ffffff",
    text: "#4a4a4a",
  },
  typography: {
    headingFont: "font-sans",
    bodyFont: "font-sans",
    h1Size: 34,
    h2Size: 13,
    pSize: 9,
  },
  spacing: { sectionGap: 22, itemGap: 16 },
  layout: { leftColWidth: 42, skillsStyle: "points", showPhoto: true },
};

type DesignConfig = typeof DEFAULT_DESIGN;

// Bandeau de titre orange.
const Band = ({ title, design }: { title: string; design: DesignConfig }) => (
  <div
    className="inline-flex items-center px-7 py-[7px]"
    style={{ background: design.colors.primary }}
  >
    <span
      className={`${design.typography.headingFont} font-semibold uppercase tracking-[0.3em] text-[#ffffff]`}
      style={{ fontSize: design.typography.h2Size - 2 }}
    >
      {title}
    </span>
  </div>
);

const Dots = ({ niveau, color }: { niveau: number; color: string }) => {
  const active = Math.round((niveau / 100) * 4);
  return (
    <div className="flex gap-3">
      {[...Array(4)].map((_, i) => (
        <span
          key={i}
          className="w-[15px] h-[15px] rounded-full"
          style={{ background: i < active ? color : "#c9ecea" }}
        />
      ))}
    </div>
  );
};

export default function SodaTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const orange = design.colors.primary;
  const teal = design.colors.secondary;
  const texte = design.colors.text;
  const doux = "#7b7b7b";

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const comps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());
  const socials = cvData.liensSociaux.filter((l) => l.url.trim());

  const levelToPercent = (niveau: string) =>
    ({
      Débutant: 20,
      Élémentaire: 35,
      Intermédiaire: 55,
      Avancé: 75,
      Courant: 88,
      Bilingue: 100,
    })[niveau] ?? 50;

  const ps = design.typography.pSize;
  const yearRange = (deb: string, fin: string, actuel?: boolean) =>
    `${(deb || "").split("-")[0] || "—"}-${
      actuel ? "auj." : (fin || "").split("-")[0] || "—"
    }`;

  return (
    <div
      className={`w-[794px] min-h-[1123px] relative overflow-hidden ${design.typography.bodyFont}`}
      style={{ backgroundColor: design.colors.background }}
    >
      {/* ── BLOBS DÉCORATIFS ── */}
      <div
        className="absolute -top-[170px] -left-[150px] w-[560px] h-[520px]"
        style={{
          background: "linear-gradient(135deg, #ef8354 0%, #e98a9a 45%, #9aa7d8 100%)",
          borderRadius: "38% 62% 55% 45% / 45% 48% 52% 55%",
        }}
      />
      <div
        className="absolute -bottom-[130px] -right-[120px] w-[380px] h-[360px]"
        style={{
          background: "linear-gradient(160deg, #b3c6ef 0%, #8fa9e8 100%)",
          borderRadius: "55% 45% 42% 58% / 50% 55% 45% 50%",
        }}
      />
      <div
        className="absolute top-[290px] -right-[90px] w-[220px] h-[300px]"
        style={{
          background: "linear-gradient(150deg, #c5d2f2 0%, #a9bbec 100%)",
          borderRadius: "60% 40% 45% 55% / 45% 60% 40% 55%",
        }}
      />
      {/* vagues déco haut-droit */}
      <div className="absolute top-9 right-[190px] flex flex-col gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[2px] w-[150px]"
            style={{ background: orange, borderRadius: 2 }}
          />
        ))}
      </div>

      {/* ── CONTENU ── */}
      <div className="relative flex">
        {/* Colonne gauche */}
        <div
          className="flex-shrink-0 flex flex-col px-9 pt-10 pb-10"
          style={{ width: `${design.layout.leftColWidth}%`, gap: design.spacing.sectionGap }}
        >
          {design.layout.showPhoto && (
            <div
              className="w-[190px] h-[190px] rounded-full overflow-hidden relative self-center flex-shrink-0"
              style={{ background: "#bfe0f2" }}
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
                  <User className="w-14 h-14 text-[#ffffff]" />
                </div>
              )}
            </div>
          )}

          <div className="mt-4">
            <Band title="Contact" design={design} />
            <div className="flex flex-col gap-3 mt-4 pl-1">
              {cvData.telephone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#1d1d1c" }} />
                  <span style={{ fontSize: ps + 1, color: texte }}>{cvData.telephone}</span>
                </div>
              )}
              {cvData.email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "#1d1d1c" }} />
                  <span className="break-all" style={{ fontSize: ps + 1, color: texte }}>
                    {cvData.email}
                  </span>
                </div>
              )}
              {cvData.adresse && (
                <div className="flex items-center gap-3">
                  <Home className="w-4 h-4 flex-shrink-0" style={{ color: "#1d1d1c" }} />
                  <span style={{ fontSize: ps + 1, color: texte }}>{cvData.adresse}</span>
                </div>
              )}
              {socials.slice(0, 2).map((l, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Globe className="w-4 h-4 flex-shrink-0" style={{ color: "#1d1d1c" }} />
                  <span className="break-all" style={{ fontSize: ps + 1, color: "#3a7bd5" }}>
                    {l.url}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {comps.length > 0 && (
            <div>
              <Band title="Compétences" design={design} />
              <div className="flex flex-col gap-3.5 mt-4 pl-1">
                {comps.map((c, i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <span style={{ fontSize: ps + 1, color: texte }}>{c.nom}</span>
                    <Dots niveau={c.niveau} color={teal} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {langs.length > 0 && (
            <div>
              <Band title="Langues" design={design} />
              <div className="flex flex-col gap-3.5 mt-4 pl-1">
                {langs.map((l, i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <span style={{ fontSize: ps + 1, color: texte }}>{l.nom}</span>
                    <Dots niveau={levelToPercent(l.niveau)} color={teal} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {forms.length > 0 && (
            <div>
              <Band title="Formations" design={design} />
              <div className="flex flex-col gap-4 mt-4 pl-1">
                {forms.map((f, i) => (
                  <div key={i}>
                    <p
                      className="uppercase tracking-wide"
                      style={{ fontSize: ps + 1, color: texte }}
                    >
                      {f.diplome}
                    </p>
                    <p style={{ fontSize: ps + 0.5, color: doux }}>{f.etablissement}</p>
                    <p style={{ fontSize: ps + 0.5, color: doux }}>
                      {yearRange(f.dateDebut, f.dateFin)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Colonne droite */}
        <div className="flex-1 min-w-0 pr-10 pl-2 pt-16 pb-10">
          <h1
            className={`${design.typography.headingFont} font-bold uppercase leading-tight`}
            style={{ fontSize: design.typography.h1Size - 10, color: teal }}
          >
            {cvData.prenom || "Prénom"}
          </h1>
          <h1
            className={`${design.typography.headingFont} font-extrabold uppercase tracking-[0.04em] leading-tight`}
            style={{ fontSize: design.typography.h1Size, color: teal }}
          >
            {cvData.nom || "Nom"}
          </h1>
          <p
            className="font-serif italic mt-2"
            style={{ fontSize: ps + 9, color: "#555555" }}
          >
            {cvData.posteVise || "Votre titre professionnel"}
          </p>

          {cvData.objectif && (
            <div className="mt-8">
              <Band title="À propos" design={design} />
              <p
                className="mt-4 leading-[1.8] text-justify"
                style={{ fontSize: ps + 1.5, color: doux }}
              >
                « {cvData.objectif} »
              </p>
            </div>
          )}

          {exps.length > 0 && (
            <div className="mt-8">
              <Band title="Expériences" design={design} />
              <div className="mt-5 flex flex-col">
                {exps.map((e, i) => (
                  <div key={i} className="flex gap-4">
                    {/* rail timeline : cercle + trait */}
                    <div className="flex flex-col items-center flex-shrink-0 pt-[3px]">
                      <span
                        className="w-[11px] h-[11px] rounded-full flex-shrink-0"
                        style={{ border: `2px solid ${teal}`, background: "#ffffff" }}
                      />
                      {i < exps.length - 1 && (
                        <span className="w-px flex-1" style={{ background: "#d5d5d5" }} />
                      )}
                    </div>
                    <div className="pb-6 min-w-0">
                      <p style={{ fontSize: ps + 2, color: "#3d3d3d" }}>
                        <span className="font-semibold">{e.poste}</span>
                        {e.entreprise ? (
                          <span style={{ color: doux }}>, {e.entreprise}</span>
                        ) : null}
                      </p>
                      <p className="mt-1" style={{ fontSize: ps + 1, color: texte }}>
                        {fmtDate(e.dateDebut) || "—"} –{" "}
                        {e.actuel ? "Présent" : fmtDate(e.dateFin) || "—"}
                      </p>
                      {e.description && (
                        <div
                          className="mt-1.5 leading-[1.7] text-justify"
                          style={{ fontSize: ps + 1, color: doux }}
                        >
                          {e.description.split("\n").map((line, idx) => (
                            <p key={idx} className="mb-0.5">
                              {line.replace(/^[-•]\s*/, "")}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
