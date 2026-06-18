// // src/components/templates/ClassiqueTemplate.tsx
// "use client";

// import Image from "next/image";
// import { useCvStore } from "../../store/useCvStore";
// import { fmtDate } from "../../lib/cv-utils";
// import { User } from "lucide-react";
// import { TemplateStaticProps } from "./types";

// // ─── COULEURS DU TEMPLATE (Extraites de l'image) ───
// const BG_BLUE = "#e9f8f9"; // Bleu très clair de l'en-tête
// const BG_GREEN = "#e5f6d3"; // Vert clair de la boîte Expérience
// const TEXT_BLACK = "#111111";
// const TEXT_GRAY = "#555555";
// const BAR_BG = "#e5e5e5";
// // ───────────────────────────────────────────────────

// export default function ClassiqueTemplate({
//   cvData: propCvData,
// }: TemplateStaticProps) {
//   const storeCvData = useCvStore().cvData;
//   const cvData = propCvData ?? storeCvData;

//   const exps = cvData.experiences.filter((e) => e.poste.trim());
//   const forms = cvData.formations.filter((f) => f.diplome.trim());
//   const comps = cvData.competences.filter((c) => c.nom.trim());
//   const langs = cvData.langues.filter((l) => l.nom.trim());
//   const refs = cvData.references.filter((r) => r.nom.trim());
//   const socials = cvData.liensSociaux.filter((l) => l.url.trim());

//   const interestsList = cvData.loisirs
//     ? cvData.loisirs
//         .split(",")
//         .map((s) => s.trim())
//         .filter(Boolean)
//     : [];

//   return (
//     <div className="w-[794px] min-h-[1123px] bg-[#ffffff] text-[#111111] font-sans shadow-2xl relative overflow-hidden flex flex-col">
//       {/* =========================================
//           EN-TÊTE ASYMÉTRIQUE (Bleu et Blanc)
//           ========================================= */}
//       <div className="relative w-full h-[240px] flex">
//         {/* Fond bleu clair à droite */}
//         <div
//           className="absolute top-0 right-0 w-[72%] h-full z-0"
//           style={{ backgroundColor: BG_BLUE }}
//         ></div>

//         {/* 1. Colonne Contact (Gauche - Blanche) */}
//         <div className="w-[28%] pt-16 pl-10 pr-4 z-10 flex flex-col gap-2.5">
//           {cvData.telephone && (
//             <div className="flex gap-2 items-start text-[9.5px]">
//               <span className="font-bold text-[#000000] min-w-[12px]">P :</span>
//               <span className="text-[#000000] font-medium">
//                 {cvData.telephone}
//               </span>
//             </div>
//           )}
//           {cvData.email && (
//             <div className="flex gap-2 items-start text-[9.5px]">
//               <span className="font-bold text-[#000000] min-w-[12px]">E :</span>
//               <span className="text-[#000000] font-medium break-all">
//                 {cvData.email}
//               </span>
//             </div>
//           )}
//           {cvData.adresse && (
//             <div className="flex gap-2 items-start text-[9.5px]">
//               <span className="font-bold text-[#000000] min-w-[12px]">A :</span>
//               <span className="text-[#000000] font-medium leading-[1.3]">
//                 {cvData.adresse}
//               </span>
//             </div>
//           )}

//           {/* Infos personnelles injectées subtilement dans le même style */}
//           {(cvData.dateNaissance || cvData.nationalite || cvData.sexe) && (
//             <div className="mt-2 pt-2 border-t border-[#e5e7eb] flex flex-col gap-2.5">
//               {cvData.dateNaissance && (
//                 <div className="flex gap-2 items-start text-[9.5px]">
//                   <span className="font-bold text-[#000000] min-w-[12px]">
//                     D :
//                   </span>
//                   <span className="text-[#000000] font-medium leading-[1.3]">
//                     {fmtDate(cvData.dateNaissance)}{" "}
//                     {cvData.lieuNaissance ? `(${cvData.lieuNaissance})` : ""}
//                   </span>
//                 </div>
//               )}
//               {cvData.nationalite && (
//                 <div className="flex gap-2 items-start text-[9.5px]">
//                   <span className="font-bold text-[#000000] min-w-[12px]">
//                     N :
//                   </span>
//                   <span className="text-[#000000] font-medium">
//                     {cvData.nationalite}
//                   </span>
//                 </div>
//               )}
//               {(cvData.sexe || cvData.situationFamiliale) && (
//                 <div className="flex gap-2 items-start text-[9.5px]">
//                   <span className="font-bold text-[#000000] min-w-[12px]">
//                     S :
//                   </span>
//                   <span className="text-[#000000] font-medium">
//                     {[cvData.sexe, cvData.situationFamiliale]
//                       .filter(Boolean)
//                       .join(" - ")}
//                   </span>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         {/* 2. Colonne Titre & Nom (Centre/Droite - Bleue) */}
//         <div className="w-[42%] pt-14 pl-6 z-10 flex flex-col">
//           <h1 className="text-[38px] font-extrabold leading-[1.1] tracking-tight text-[#000000]">
//             {cvData.prenom} <br /> {cvData.nom}
//           </h1>
//           {cvData.posteVise && (
//             <h2 className="text-[17px] font-bold mt-3 leading-[1.2] text-[#000000]">
//               {cvData.posteVise.split(" ").length > 2 ? (
//                 <>
//                   {cvData.posteVise.split(" ").slice(0, 2).join(" ")}
//                   <br />
//                   {cvData.posteVise.split(" ").slice(2).join(" ")}
//                 </>
//               ) : (
//                 cvData.posteVise
//               )}
//             </h2>
//           )}
//         </div>

//         {/* 3. Photo & Décorations (Extrême Droite) */}
//         <div className="w-[30%] relative z-10">
//           <div className="absolute top-[4.5rem] right-10 w-[150px] h-[150px]">
//             {/* Décoration SVG type fil de fer (Wireframe) */}
//             <svg
//               className="absolute -top-6 -left-8 w-[200px] h-[200px] text-[#333333]"
//               viewBox="0 0 100 100"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="0.3"
//             >
//               <ellipse
//                 cx="50"
//                 cy="50"
//                 rx="42"
//                 ry="30"
//                 transform="rotate(-15 50 50)"
//               />
//               <ellipse
//                 cx="50"
//                 cy="50"
//                 rx="42"
//                 ry="30"
//                 transform="rotate(35 50 50)"
//               />
//             </svg>

//             {/* L'image circulaire */}
//             <div className="w-full h-full rounded-full overflow-hidden relative shadow-md z-10 bg-[#ffffff]">
//               {cvData.photo ? (
//                 <Image
//                   src={cvData.photo}
//                   alt="Profil"
//                   fill
//                   className="object-cover"
//                   unoptimized
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center bg-[#e4e4e7]">
//                   <User className="w-16 h-16 text-[#a1a1aa]" />
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* =========================================
//           CORPS DU CV (2 COLONNES)
//           ========================================= */}
//       <div className="flex px-10 pt-6 pb-10 flex-1 gap-12">
//         {/* COLONNE GAUCHE (Expériences, Compétences, Langues) */}
//         <div className="w-[52%] flex flex-col gap-6">
//           {/* Boîte Verte : Expériences */}
//           {exps.length > 0 && (
//             <div
//               className="rounded-[28px] p-7 shadow-sm"
//               style={{ backgroundColor: BG_GREEN }}
//             >
//               <h3 className="text-[18px] font-bold text-[#000000] mb-5">
//                 Experience
//               </h3>

//               <div className="space-y-5">
//                 {exps.map((exp, i) => (
//                   <div key={i}>
//                     <div className="flex items-baseline justify-between mb-1.5">
//                       <h4 className="text-[11px] font-bold text-[#000000] truncate w-1/2">
//                         {exp.poste}
//                       </h4>
//                       <span className="text-[9px] font-bold text-[#333333] text-right w-1/2">
//                         {exp.entreprise} |{" "}
//                         {fmtDate(exp.dateDebut).split(" ")[1] || "—"}-
//                         {exp.actuel
//                           ? "Present"
//                           : fmtDate(exp.dateFin).split(" ")[1] || "—"}
//                       </span>
//                     </div>
//                     <div className="text-[8.5px] leading-[1.5] text-[#555555] text-justify">
//                       {exp.description.split("\n").map((line, idx) => (
//                         <p key={idx} className="mb-0.5">
//                           {line.replace(/^[-•]\s*/, "")}
//                         </p>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Compétences (Skills) - Fond blanc */}
//           {comps.length > 0 && (
//             <div className="px-2">
//               <h3 className="text-[18px] font-bold text-[#000000] mb-4">
//                 Skills
//               </h3>

//               <div className="grid grid-cols-2 gap-x-6 gap-y-3.5">
//                 {comps.map((comp, i) => (
//                   <div key={i} className="flex flex-col gap-1.5">
//                     <span className="text-[9px] font-bold text-[#000000]">
//                       {comp.nom}
//                     </span>
//                     <div
//                       className="w-full h-[5px] rounded-full"
//                       style={{ backgroundColor: BAR_BG }}
//                     >
//                       <div
//                         className="h-full rounded-full bg-[#000000]"
//                         style={{ width: `${comp.niveau}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Langues */}
//           {langs.length > 0 && (
//             <div className="px-2">
//               <h3 className="text-[18px] font-bold text-[#000000] mb-4">
//                 Languages
//               </h3>
//               <div className="grid grid-cols-2 gap-x-6 gap-y-3.5">
//                 {langs.map((lang, i) => {
//                   const pct =
//                     {
//                       Débutant: 20,
//                       Élémentaire: 40,
//                       Intermédiaire: 60,
//                       Avancé: 80,
//                       Courant: 90,
//                       Bilingue: 100,
//                     }[lang.niveau] || 50;
//                   return (
//                     <div key={i} className="flex flex-col gap-1.5">
//                       <span className="text-[9px] font-bold text-[#000000]">
//                         {lang.nom}{" "}
//                         <span className="font-normal text-[#555555]">
//                           ({lang.niveau})
//                         </span>
//                       </span>
//                       <div
//                         className="w-full h-[5px] rounded-full"
//                         style={{ backgroundColor: BAR_BG }}
//                       >
//                         <div
//                           className="h-full rounded-full bg-[#000000]"
//                           style={{ width: `${pct}%` }}
//                         ></div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* Réseaux sociaux */}
//           {socials.length > 0 && (
//             <div className="px-2 mt-auto">
//               <h3 className="text-[18px] font-bold text-[#000000] mb-3">
//                 Socials
//               </h3>
//               <div className="flex flex-col gap-1.5">
//                 {socials.map((soc, i) => (
//                   <div
//                     key={i}
//                     className="flex items-center gap-2 text-[9px] font-bold text-[#000000]"
//                   >
//                     <span className="min-w-[15px]">{soc.plateforme[0]} :</span>
//                     <span className="font-medium text-[#555555]">
//                       {soc.url.replace(/^https?:\/\//, "")}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* COLONNE DROITE (Profil, Éducation, Références, Loisirs) */}
//         <div className="w-[48%] flex flex-col gap-6 pt-16">
//           {/* Summary / Objectif */}
//           {cvData.objectif && (
//             <div>
//               <h3 className="text-[18px] font-bold text-[#000000] mb-3">
//                 Summary
//               </h3>
//               <p className="text-[8.5px] leading-[1.6] text-[#4b5563] text-justify">
//                 {cvData.objectif}
//               </p>
//             </div>
//           )}

//           {/* Éducation */}
//           {forms.length > 0 && (
//             <div>
//               <h3 className="text-[18px] font-bold text-[#000000] mb-4">
//                 Education
//               </h3>
//               <div className="space-y-4">
//                 {forms.map((form, i) => (
//                   <div key={i}>
//                     <h4 className="text-[11px] font-bold text-[#000000]">
//                       {form.diplome}
//                     </h4>
//                     <p className="text-[9.5px] italic text-[#555555] my-0.5">
//                       {form.etablissement} {form.lieu ? `(${form.lieu})` : ""}
//                     </p>
//                     <p className="text-[9.5px] font-bold text-[#000000] mb-1">
//                       {fmtDate(form.dateDebut).split(" ")[1]}
//                     </p>
//                     {form.description && (
//                       <p className="text-[8.5px] leading-[1.5] text-[#6b7280] text-justify">
//                         {form.description}
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Références */}
//           {refs.length > 0 && (
//             <div>
//               <h3 className="text-[18px] font-bold text-[#000000] mb-4">
//                 References
//               </h3>
//               <div className="space-y-3">
//                 {refs.map((ref, i) => (
//                   <div key={i}>
//                     <h4 className="text-[10px] font-bold text-[#000000]">
//                       {ref.nom}
//                     </h4>
//                     <p className="text-[9px] text-[#555555] italic">
//                       {ref.poste} | {ref.entreprise}
//                     </p>
//                     <p className="text-[8.5px] text-[#6b7280] mt-0.5">
//                       P: {ref.telephone} {ref.email ? ` | E: ${ref.email}` : ""}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Loisirs / Intérêts */}
//           {interestsList.length > 0 && (
//             <div>
//               <h3 className="text-[18px] font-bold text-[#000000] mb-3">
//                 Interests
//               </h3>
//               <div className="flex flex-wrap gap-2">
//                 {interestsList.map((interest, i) => (
//                   <span
//                     key={i}
//                     className="px-3 py-1 bg-[#f3f4f6] text-[#111111] text-[9px] font-bold rounded-full"
//                   >
//                     {interest}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// src/components/templates/ClassiqueTemplate.tsx
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { fmtDate } from "../../lib/cv-utils";
import { User } from "lucide-react";
import { TemplateStaticProps } from "./types";

// ─── CONFIGURATION PAR DÉFAUT (Robustesse) ───
const DEFAULT_DESIGN = {
  colors: {
    primary: "#111111", // Noir pour les titres et éléments forts
    secondary: "#e9f8f9", // Bleu très clair pour les blocs de fond
    background: "#ffffff",
    text: "#555555", // Gris foncé pour le texte
  },
  typography: {
    headingFont: "font-sans",
    bodyFont: "font-sans",
    h1Size: 38,
    h2Size: 18,
    pSize: 9,
  },
  spacing: { sectionGap: 24, itemGap: 16 },
  layout: { leftColWidth: 52, skillsStyle: "barres", showPhoto: true },
};

// ─── COMPOSANT POUR LES SKILLS ───
const SkillRenderer = ({
  niveau,
  styleType,
  color,
}: {
  niveau: number;
  styleType: string;
  color: string;
}) => {
  const activeCount = Math.round((niveau / 100) * 5);

  if (styleType === "points") {
    return (
      <div className="flex gap-1.5 mt-1">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: i < activeCount ? color : "#e5e7eb" }}
          />
        ))}
      </div>
    );
  }
  if (styleType === "etoiles") {
    return (
      <div className="flex gap-1 mt-0.5">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            style={{
              color: i < activeCount ? color : "#e5e7eb",
              fontSize: "14px",
              lineHeight: 1,
            }}
          >
            ★
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="w-full h-[5px] rounded-full bg-[#e5e7eb] mt-1.5">
      <div
        className="h-full rounded-full"
        style={{ width: `${niveau}%`, backgroundColor: color }}
      />
    </div>
  );
};

export default function ClassiqueTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const comps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());
  const refs = cvData.references.filter((r) => r.nom.trim());
  const socials = cvData.liensSociaux.filter((l) => l.url.trim());

  const interestsList = cvData.loisirs
    ? cvData.loisirs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <div
      className={`w-[794px] min-h-[1123px] font-sans shadow-2xl relative overflow-hidden flex flex-col ${design.typography.bodyFont}`}
      style={{
        backgroundColor: design.colors.background,
        color: design.colors.text,
      }}
    >
      {/* =========================================
          EN-TÊTE ASYMÉTRIQUE
          ========================================= */}
      <div className="relative w-full h-[240px] flex">
        {/* Fond de la partie droite du header */}
        <div
          className="absolute top-0 right-0 w-[72%] h-full z-0"
          style={{ backgroundColor: design.colors.secondary }}
        ></div>

        {/* 1. Colonne Contact (Gauche - Blanche) */}
        <div className="w-[28%] pt-16 pl-10 pr-4 z-10 flex flex-col gap-2.5">
          {cvData.telephone && (
            <div
              className="flex gap-2 items-start"
              style={{ fontSize: design.typography.pSize + 0.5 }}
            >
              <span
                className="font-bold min-w-[12px]"
                style={{ color: design.colors.primary }}
              >
                P :
              </span>
              <span className="font-medium">{cvData.telephone}</span>
            </div>
          )}
          {cvData.email && (
            <div
              className="flex gap-2 items-start"
              style={{ fontSize: design.typography.pSize + 0.5 }}
            >
              <span
                className="font-bold min-w-[12px]"
                style={{ color: design.colors.primary }}
              >
                E :
              </span>
              <span className="font-medium break-all">{cvData.email}</span>
            </div>
          )}
          {cvData.adresse && (
            <div
              className="flex gap-2 items-start"
              style={{ fontSize: design.typography.pSize + 0.5 }}
            >
              <span
                className="font-bold min-w-[12px]"
                style={{ color: design.colors.primary }}
              >
                A :
              </span>
              <span className="font-medium leading-[1.3]">
                {cvData.adresse}
              </span>
            </div>
          )}

          {/* Infos personnelles */}
          {(cvData.dateNaissance || cvData.nationalite || cvData.sexe) && (
            <div className="mt-2 pt-2 border-t border-[#e5e7eb] flex flex-col gap-2.5">
              {cvData.dateNaissance && (
                <div
                  className="flex gap-2 items-start"
                  style={{ fontSize: design.typography.pSize + 0.5 }}
                >
                  <span
                    className="font-bold min-w-[12px]"
                    style={{ color: design.colors.primary }}
                  >
                    D :
                  </span>
                  <span className="font-medium leading-[1.3]">
                    {fmtDate(cvData.dateNaissance)}{" "}
                    {cvData.lieuNaissance ? `(${cvData.lieuNaissance})` : ""}
                  </span>
                </div>
              )}
              {cvData.nationalite && (
                <div
                  className="flex gap-2 items-start"
                  style={{ fontSize: design.typography.pSize + 0.5 }}
                >
                  <span
                    className="font-bold min-w-[12px]"
                    style={{ color: design.colors.primary }}
                  >
                    N :
                  </span>
                  <span className="font-medium">{cvData.nationalite}</span>
                </div>
              )}
              {(cvData.sexe || cvData.situationFamiliale) && (
                <div
                  className="flex gap-2 items-start"
                  style={{ fontSize: design.typography.pSize + 0.5 }}
                >
                  <span
                    className="font-bold min-w-[12px]"
                    style={{ color: design.colors.primary }}
                  >
                    S :
                  </span>
                  <span className="font-medium">
                    {[cvData.sexe, cvData.situationFamiliale]
                      .filter(Boolean)
                      .join(" - ")}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 2. Colonne Titre & Nom (Centre/Droite) */}
        <div className="w-[42%] pt-14 pl-6 z-10 flex flex-col">
          <h1
            className={`${design.typography.headingFont} font-extrabold leading-[1.1] tracking-tight`}
            style={{
              fontSize: design.typography.h1Size,
              color: design.colors.primary,
            }}
          >
            {cvData.prenom} <br /> {cvData.nom}
          </h1>
          {cvData.posteVise && (
            <h2
              className={`${design.typography.headingFont} font-bold mt-3 leading-[1.2]`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              {cvData.posteVise.split(" ").length > 2 ? (
                <>
                  {cvData.posteVise.split(" ").slice(0, 2).join(" ")}
                  <br />
                  {cvData.posteVise.split(" ").slice(2).join(" ")}
                </>
              ) : (
                cvData.posteVise
              )}
            </h2>
          )}
        </div>

        {/* 3. Photo & Décorations */}
        <div className="w-[30%] relative z-10">
          {design.layout.showPhoto && (
            <div className="absolute top-[4.5rem] right-10 w-[150px] h-[150px]">
              {/* Décoration SVG type fil de fer (Wireframe) */}
              <svg
                className="absolute -top-6 -left-8 w-[200px] h-[200px]"
                style={{ color: design.colors.primary, opacity: 0.2 }}
                viewBox="0 0 100 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.3"
              >
                <ellipse
                  cx="50"
                  cy="50"
                  rx="42"
                  ry="30"
                  transform="rotate(-15 50 50)"
                />
                <ellipse
                  cx="50"
                  cy="50"
                  rx="42"
                  ry="30"
                  transform="rotate(35 50 50)"
                />
              </svg>

              <div className="w-full h-full rounded-full overflow-hidden relative shadow-md z-10 bg-[#ffffff]">
                {cvData.photo ? (
                  <Image
                    src={cvData.photo}
                    alt="Profil"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#e4e4e7]">
                    <User className="w-16 h-16 text-[#a1a1aa]" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================
          CORPS DU CV (2 COLONNES)
          ========================================= */}
      <div className="flex px-10 pt-6 pb-10 flex-1 gap-12">
        {/* COLONNE GAUCHE */}
        <div
          className="flex flex-col"
          style={{
            width: `${design.layout.leftColWidth}%`,
            gap: design.spacing.sectionGap,
          }}
        >
          {/* Boîte Expériences */}
          {exps.length > 0 && (
            <div
              className="rounded-[28px] p-7 shadow-sm"
              style={{ backgroundColor: design.colors.secondary }}
            >
              <h3
                className={`${design.typography.headingFont} font-bold mb-5`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Experience
              </h3>

              <div
                className="flex flex-col"
                style={{ gap: design.spacing.itemGap }}
              >
                {exps.map((exp, i) => (
                  <div key={i}>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <h4
                        className="font-bold truncate w-1/2"
                        style={{
                          fontSize: design.typography.pSize + 2,
                          color: design.colors.primary,
                        }}
                      >
                        {exp.poste}
                      </h4>
                      <span
                        className="font-bold text-right w-1/2 opacity-70"
                        style={{ fontSize: design.typography.pSize }}
                      >
                        {exp.entreprise} |{" "}
                        {fmtDate(exp.dateDebut).split(" ")[1] || "—"}-
                        {exp.actuel
                          ? "Present"
                          : fmtDate(exp.dateFin).split(" ")[1] || "—"}
                      </span>
                    </div>
                    <div
                      className="leading-[1.5] text-justify opacity-90"
                      style={{ fontSize: design.typography.pSize - 0.5 }}
                    >
                      {exp.description.split("\n").map((line, idx) => (
                        <p key={idx} className="mb-0.5">
                          {line.replace(/^[-•]\s*/, "")}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compétences (Skills) */}
          {comps.length > 0 && (
            <div className="px-2">
              <h3
                className={`${design.typography.headingFont} font-bold mb-4`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Skills
              </h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {comps.map((comp, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span
                      className="font-bold"
                      style={{
                        fontSize: design.typography.pSize,
                        color: design.colors.primary,
                      }}
                    >
                      {comp.nom}
                    </span>
                    <SkillRenderer
                      niveau={comp.niveau}
                      styleType={design.layout.skillsStyle}
                      color={design.colors.primary}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Langues */}
          {langs.length > 0 && (
            <div className="px-2">
              <h3
                className={`${design.typography.headingFont} font-bold mb-4`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Languages
              </h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {langs.map((lang, i) => {
                  const pct =
                    {
                      Débutant: 20,
                      Élémentaire: 40,
                      Intermédiaire: 60,
                      Avancé: 80,
                      Courant: 90,
                      Bilingue: 100,
                    }[lang.niveau] || 50;
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <span
                        className="font-bold"
                        style={{
                          fontSize: design.typography.pSize,
                          color: design.colors.primary,
                        }}
                      >
                        {lang.nom}{" "}
                        <span className="font-normal opacity-60">
                          ({lang.niveau})
                        </span>
                      </span>
                      <SkillRenderer
                        niveau={pct}
                        styleType={design.layout.skillsStyle}
                        color={design.colors.primary}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Réseaux sociaux */}
          {socials.length > 0 && (
            <div className="px-2 mt-auto">
              <h3
                className={`${design.typography.headingFont} font-bold mb-3`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Socials
              </h3>
              <div className="flex flex-col gap-1.5">
                {socials.map((soc, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 font-bold"
                    style={{
                      fontSize: design.typography.pSize,
                      color: design.colors.primary,
                    }}
                  >
                    <span className="min-w-[15px]">{soc.plateforme[0]} :</span>
                    <span className="font-medium opacity-80">
                      {soc.url.replace(/^https?:\/\//, "")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* COLONNE DROITE */}
        <div
          className="flex flex-col pt-16"
          style={{
            width: `${100 - design.layout.leftColWidth}%`,
            gap: design.spacing.sectionGap,
          }}
        >
          {/* Summary / Objectif */}
          {cvData.objectif && (
            <div>
              <h3
                className={`${design.typography.headingFont} font-bold mb-3`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Summary
              </h3>
              <p
                className="leading-[1.6] text-justify opacity-90"
                style={{ fontSize: design.typography.pSize - 0.5 }}
              >
                {cvData.objectif}
              </p>
            </div>
          )}

          {/* Éducation */}
          {forms.length > 0 && (
            <div>
              <h3
                className={`${design.typography.headingFont} font-bold mb-4`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Education
              </h3>
              <div
                className="flex flex-col"
                style={{ gap: design.spacing.itemGap }}
              >
                {forms.map((form, i) => (
                  <div key={i}>
                    <h4
                      className="font-bold"
                      style={{
                        fontSize: design.typography.pSize + 2,
                        color: design.colors.primary,
                      }}
                    >
                      {form.diplome}
                    </h4>
                    <p
                      className="italic opacity-80 my-0.5"
                      style={{ fontSize: design.typography.pSize + 0.5 }}
                    >
                      {form.etablissement} {form.lieu ? `(${form.lieu})` : ""}
                    </p>
                    <p
                      className="font-bold mb-1"
                      style={{
                        fontSize: design.typography.pSize + 0.5,
                        color: design.colors.primary,
                      }}
                    >
                      {fmtDate(form.dateDebut).split(" ")[1]}
                    </p>
                    {form.description && (
                      <p
                        className="leading-[1.5] text-justify opacity-90"
                        style={{ fontSize: design.typography.pSize - 0.5 }}
                      >
                        {form.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Références */}
          {refs.length > 0 && (
            <div>
              <h3
                className={`${design.typography.headingFont} font-bold mb-4`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                References
              </h3>
              <div
                className="flex flex-col"
                style={{ gap: design.spacing.itemGap - 2 }}
              >
                {refs.map((ref, i) => (
                  <div key={i}>
                    <h4
                      className="font-bold"
                      style={{
                        fontSize: design.typography.pSize + 1,
                        color: design.colors.primary,
                      }}
                    >
                      {ref.nom}
                    </h4>
                    <p
                      className="italic opacity-80"
                      style={{ fontSize: design.typography.pSize }}
                    >
                      {ref.poste} | {ref.entreprise}
                    </p>
                    <p
                      className="opacity-90 mt-0.5"
                      style={{ fontSize: design.typography.pSize - 0.5 }}
                    >
                      P: {ref.telephone} {ref.email ? ` | E: ${ref.email}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loisirs / Intérêts */}
          {interestsList.length > 0 && (
            <div>
              <h3
                className={`${design.typography.headingFont} font-bold mb-3`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {interestsList.map((interest, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 font-bold rounded-full"
                    style={{
                      backgroundColor: design.colors.secondary,
                      color: design.colors.primary,
                      fontSize: design.typography.pSize,
                    }}
                  >
                    {interest}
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