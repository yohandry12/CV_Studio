// src/components/templates/EditorialTemplate.tsx
// Modèle « Éditorial » — inspiré d'une maquette magazine : panneau crème
// arrondi à gauche (photo ronde, contacts centrés, langues, loisirs), grand
// nom serif display à droite, sections marquées d'un losange sur ligne
// verticale, compétences en pilules beiges.
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import { Phone, Mail, MapPin, User } from "lucide-react";

const DEFAULT_DESIGN = {
  colors: {
    primary: "#1d1d1c", // encre
    secondary: "#e9dfd2", // panneau crème
    background: "#fdfcf9",
    text: "#2a2a28",
  },
  typography: {
    headingFont: "font-serif",
    bodyFont: "font-sans",
    h1Size: 40,
    h2Size: 17,
    pSize: 9.5,
  },
  spacing: { sectionGap: 24, itemGap: 16 },
  layout: { leftColWidth: 34, skillsStyle: "points", showPhoto: true },
};

type DesignConfig = typeof DEFAULT_DESIGN;

// Titre de section droit : losange + grand serif.
const SectionTitle = ({
  title,
  design,
}: {
  title: string;
  design: DesignConfig;
}) => (
  <div className="flex items-center gap-3">
    <span
      className="w-[9px] h-[9px] rotate-45 flex-shrink-0 -ml-[4.5px]"
      style={{ background: design.colors.primary }}
    />
    <h2
      className={`${design.typography.headingFont}`}
      style={{ fontSize: design.typography.h2Size, color: design.colors.primary }}
    >
      {title}
    </h2>
  </div>
);

export default function EditorialTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const encre = design.colors.primary;
  const creme = design.colors.secondary;
  const texte = design.colors.text;
  const doux = "#6c675e";

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const comps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());
  const loisirs = cvData.loisirs
    ? cvData.loisirs.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6)
    : [];

  const ps = design.typography.pSize;
  const range = (deb: string, fin: string, actuel?: boolean) =>
    `${fmtDate(deb).split(" ").pop() || "—"} - ${
      actuel ? "Présent" : fmtDate(fin).split(" ").pop() || "—"
    }`;

  return (
    <div
      className={`w-[794px] min-h-[1123px] flex ${design.typography.bodyFont}`}
      style={{ backgroundColor: design.colors.background }}
    >
      {/* ── PANNEAU GAUCHE crème : il commence plus bas que le haut de page,
           avec un très grand arrondi haut-droit. La grande photo ronde est à
           cheval sur son bord supérieur — moitié sur le blanc, moitié sur le
           crème — et déborde aussi sur la droite, comme la maquette. ── */}
      <div
        className="flex-shrink-0 relative"
        style={{ width: `${design.layout.leftColWidth}%` }}
      >
        {/* panneau crème (fond) */}
        <div
          className="absolute inset-x-0 bottom-0 top-[148px]"
          style={{ background: creme, borderRadius: "0 160px 0 0" }}
        />

        {design.layout.showPhoto && (
          <div
            className="absolute top-[18px] left-[44px] w-[258px] h-[258px] rounded-full overflow-hidden z-10"
            style={{ background: "#d8cbb8" }}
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
                <User className="w-16 h-16" style={{ color: doux }} />
              </div>
            )}
          </div>
        )}

        {/* contenu du panneau, sous la photo */}
        <div className="relative flex flex-col items-center px-7 pt-[306px] pb-10">

        {/* Contacts centrés, icône au-dessus */}
        <div className="flex flex-col items-center mt-9" style={{ gap: 22 }}>
          {cvData.telephone && (
            <div className="flex flex-col items-center gap-1.5">
              <Phone className="w-4 h-4" style={{ color: doux }} />
              <span style={{ fontSize: ps, color: texte }}>{cvData.telephone}</span>
            </div>
          )}
          {cvData.email && (
            <div className="flex flex-col items-center gap-1.5">
              <Mail className="w-4 h-4" style={{ color: doux }} />
              <span className="break-all text-center" style={{ fontSize: ps, color: texte }}>
                {cvData.email}
              </span>
            </div>
          )}
          {cvData.adresse && (
            <div className="flex flex-col items-center gap-1.5">
              <MapPin className="w-4 h-4" style={{ color: doux }} />
              <span className="text-center" style={{ fontSize: ps, color: texte }}>
                {cvData.adresse}
              </span>
            </div>
          )}
        </div>

        {langs.length > 0 && (
          <div className="flex flex-col items-center mt-10">
            <h3
              className={design.typography.headingFont}
              style={{ fontSize: design.typography.h2Size, color: encre }}
            >
              Langues
            </h3>
            <div className="flex flex-col items-center gap-1 mt-3">
              {langs.map((l, i) => (
                <span key={i} style={{ fontSize: ps, color: texte }}>
                  {l.nom}
                  {l.niveau ? ` ${l.niveau.toLowerCase()}` : ""}
                </span>
              ))}
            </div>
          </div>
        )}

        {loisirs.length > 0 && (
          <div className="flex flex-col items-center mt-9">
            <h3
              className={design.typography.headingFont}
              style={{ fontSize: design.typography.h2Size, color: encre }}
            >
              Loisirs
            </h3>
            <div className="flex flex-col items-center gap-1 mt-3">
              {loisirs.map((l, i) => (
                <span key={i} style={{ fontSize: ps, color: texte }}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>

      {/* ── COLONNE DROITE : nom display + sections à losanges ── */}
      <div className="flex-1 min-w-0 pl-10 pr-9 pt-11 pb-10">
        <h1
          className={`${design.typography.headingFont} leading-[1.02]`}
          style={{ fontSize: design.typography.h1Size, color: encre }}
        >
          {cvData.prenom || "Prénom"}
          <br />
          {cvData.nom || "Nom"}
        </h1>
        <p className="mt-2.5" style={{ fontSize: ps + 3.5, color: texte }}>
          {cvData.posteVise || "Votre titre professionnel"}
        </p>

        {/* Ligne verticale continue qui porte les sections */}
        <div
          className="mt-8 flex flex-col"
          style={{
            borderLeft: `1px solid #c4bbac`,
            paddingLeft: 26,
            gap: design.spacing.sectionGap + 8,
          }}
        >
          {exps.length > 0 && (
            <div>
              <SectionTitle title="Expériences" design={design} />
              <div
                className="flex flex-col mt-4"
                style={{ gap: design.spacing.itemGap }}
              >
                {exps.map((e, i) => (
                  <div key={i}>
                    <p className="font-bold" style={{ fontSize: ps + 1.5, color: encre }}>
                      {e.entreprise} {range(e.dateDebut, e.dateFin, e.actuel)}
                    </p>
                    <p className="italic mt-0.5" style={{ fontSize: ps + 0.5, color: texte }}>
                      {e.poste}
                      {e.lieu ? ` — ${e.lieu}` : ""}
                    </p>
                    {e.description && (
                      <ul className="mt-1.5 flex flex-col gap-0.5">
                        {e.description.split("\n").map((line, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2 leading-[1.55]"
                            style={{ fontSize: ps, color: texte }}
                          >
                            <span className="flex-shrink-0">•</span>
                            <span>{line.replace(/^[-•]\s*/, "")}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {forms.length > 0 && (
            <div>
              <SectionTitle title="Formations" design={design} />
              <div
                className="flex flex-col mt-4"
                style={{ gap: design.spacing.itemGap - 4 }}
              >
                {forms.map((f, i) => (
                  <div key={i}>
                    <p className="font-bold" style={{ fontSize: ps + 1.5, color: encre }}>
                      {f.etablissement} {range(f.dateDebut, f.dateFin)}
                    </p>
                    <p className="italic mt-0.5" style={{ fontSize: ps + 0.5, color: texte }}>
                      {f.diplome}
                      {f.lieu ? ` — ${f.lieu}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {comps.length > 0 && (
            <div>
              <SectionTitle title="Compétences" design={design} />
              <div className="flex flex-wrap gap-x-4 gap-y-3 mt-4">
                {comps.map((c, i) => (
                  <span
                    key={i}
                    className="rounded-full px-6 py-1.5 text-center"
                    style={{
                      background: i % 2 === 0 ? creme : "#dcd2c2",
                      fontSize: ps + 0.5,
                      color: texte,
                    }}
                  >
                    {c.nom}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
