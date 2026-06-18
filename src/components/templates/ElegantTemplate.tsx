// // src/components/templates/ElegantTemplate.tsx
// "use client";

// import Image from "next/image";
// import { useCvStore } from "../../store/useCvStore";
// import { TemplateStaticProps } from "./types";
// import { fmtDate } from "../../lib/cv-utils";
// import { Phone, Mail, Globe, MapPin } from "lucide-react";

// // ─── COULEURS EXACTES DE L'IMAGE ───
// const BG_NAVY = "#2b3147";
// const TEXT_GOLD = "#c19b76";
// const BG_TAN = "#f4f0ea";
// // ───────────────────────────────────

// export default function ElegantTemplate({
//   cvData: propCvData,
// }: TemplateStaticProps) {
//   const storeCvData = useCvStore().cvData;
//   const cvData = propCvData ?? storeCvData;

//   const exps = cvData.experiences.filter((e) => e.poste.trim());
//   const forms = cvData.formations.filter((f) => f.diplome.trim());
//   const comps = cvData.competences.filter((c) => c.nom.trim());
//   const langs = cvData.langues.filter((l) => l.nom.trim());
//   const refs = cvData.references.filter((r) => r.nom.trim());

//   const interestsList = cvData.loisirs
//     ? cvData.loisirs
//         .split(",")
//         .map((s) => s.trim())
//         .filter(Boolean)
//     : [];

//   return (
//     <div className="w-[794px] min-h-[1123px] flex flex-col font-sans shadow-2xl relative bg-white">
//       {/* =========================================
//           1. TOP BAR (Beige / Or)
//           ========================================= */}
//       <div
//         className="h-[40px] w-full flex items-center justify-center gap-8 px-10 text-white"
//         style={{ backgroundColor: TEXT_GOLD }}
//       >
//         {cvData.telephone && (
//           <div className="flex items-center gap-1.5 text-[9px] font-medium">
//             <Phone className="w-3 h-3" /> {cvData.telephone}
//           </div>
//         )}
//         {cvData.email && (
//           <div className="flex items-center gap-1.5 text-[9px] font-medium">
//             <Mail className="w-3 h-3" /> {cvData.email}
//           </div>
//         )}
//         {cvData.adresse && (
//           <div className="flex items-center gap-1.5 text-[9px] font-medium">
//             <MapPin className="w-3 h-3" /> {cvData.adresse}
//           </div>
//         )}
//         {cvData.liensSociaux[0]?.url && (
//           <div className="flex items-center gap-1.5 text-[9px] font-medium">
//             <Globe className="w-3 h-3" />{" "}
//             {cvData.liensSociaux[0].url.replace(/^https?:\/\//, "")}
//           </div>
//         )}
//       </div>

//       {/* =========================================
//           2. HEADER (Bleu Marine)
//           ========================================= */}
//       <div
//         className="h-[160px] w-full pl-14 pt-10"
//         style={{ backgroundColor: BG_NAVY }}
//       >
//         <h1 className="text-[42px] font-serif text-white leading-[1.1] uppercase tracking-wide">
//           {cvData.prenom} <br /> {cvData.nom}
//         </h1>
//         <p className="text-[10px] text-white tracking-[0.3em] uppercase mt-4">
//           {cvData.posteVise}
//         </p>
//       </div>

//       {/* =========================================
//           PHOTO (Superposée en absolute)
//           ========================================= */}
//       <div
//         className="absolute top-[80px] right-[45px] w-[220px] h-[260px] rounded-2xl overflow-hidden shadow-xl z-20"
//         style={{ backgroundColor: "#e5e5e5" }}
//       >
//         {cvData.photo && (
//           <Image
//             src={cvData.photo}
//             alt="Profil"
//             fill
//             className="object-cover"
//             unoptimized
//           />
//         )}
//       </div>

//       {/* =========================================
//           3. ABOUT (Blanc)
//           ========================================= */}
//       <div className="h-[140px] w-full bg-white pl-14 pt-6 pr-[300px] relative z-10">
//         <h2
//           className="text-[18px] font-serif mb-2"
//           style={{ color: TEXT_GOLD }}
//         >
//           About
//         </h2>
//         <div className="w-[60%] h-px bg-zinc-300 mb-3"></div>
//         <p className="text-[8.5px] leading-[1.6] text-zinc-700 text-justify">
//           {cvData.objectif}
//         </p>

//         {/* Infos personnelles discrètes */}
//         {(cvData.dateNaissance ||
//           cvData.nationalite ||
//           cvData.situationFamiliale) && (
//           <p className="text-[8px] text-zinc-500 mt-2 italic">
//             {[
//               cvData.dateNaissance
//                 ? `Né(e) le ${fmtDate(cvData.dateNaissance)}${
//                     cvData.lieuNaissance ? ` à ${cvData.lieuNaissance}` : ""
//                   }`
//                 : null,
//               cvData.nationalite,
//               cvData.sexe,
//               cvData.situationFamiliale,
//             ]
//               .filter(Boolean)
//               .join(" • ")}
//           </p>
//         )}
//       </div>

//       {/* =========================================
//           4. MIDDLE SECTION (Beige clair - Expériences & Éducation)
//           ========================================= */}
//       <div className="flex-1 flex" style={{ backgroundColor: BG_TAN }}>
//         {/* COLONNE GAUCHE (Expériences & Références) */}
//         <div className="w-[55%] pl-14 pr-8 pt-10 pb-8 flex flex-col gap-8 border-r border-[#e0dcd5]">
//           {/* Work Experience */}
//           {exps.length > 0 && (
//             <div>
//               <h2
//                 className="text-[18px] font-serif mb-2"
//                 style={{ color: TEXT_GOLD }}
//               >
//                 Work Experience
//               </h2>
//               <div className="w-full h-px bg-[#d5cfc4] mb-6"></div>

//               <div className="space-y-6">
//                 {exps.map((exp, i) => (
//                   <div key={i}>
//                     <div className="flex justify-between items-baseline mb-0.5">
//                       <h3
//                         className="text-[12px] font-serif font-bold"
//                         style={{ color: TEXT_GOLD }}
//                       >
//                         {exp.poste}
//                       </h3>
//                       <span
//                         className="text-[12px] font-serif"
//                         style={{ color: TEXT_GOLD }}
//                       >
//                         {fmtDate(exp.dateDebut).split(" ")[1] || "—"} -{" "}
//                         {exp.actuel
//                           ? "Present"
//                           : fmtDate(exp.dateFin).split(" ")[1] || "—"}
//                       </span>
//                     </div>
//                     <p className="text-[9px] font-bold text-zinc-800 mb-1.5">
//                       {exp.entreprise} {exp.lieu ? `(${exp.lieu})` : ""}
//                     </p>
//                     <div className="text-[8.5px] leading-[1.6] text-zinc-700 text-justify">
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

//           {/* References */}
//           {refs.length > 0 && (
//             <div>
//               <h2
//                 className="text-[18px] font-serif mb-2 mt-2"
//                 style={{ color: TEXT_GOLD }}
//               >
//                 References
//               </h2>
//               <div className="w-full h-px bg-[#d5cfc4] mb-4"></div>
//               <div className="space-y-3">
//                 {refs.map((ref, i) => (
//                   <div key={i}>
//                     <h3 className="text-[10px] font-bold text-zinc-800">
//                       {ref.nom}
//                     </h3>
//                     <p className="text-[8.5px] text-zinc-600 italic mb-0.5">
//                       {ref.poste} - {ref.entreprise}
//                     </p>
//                     <p className="text-[8px] text-zinc-500">
//                       P: {ref.telephone} {ref.email ? `| E: ${ref.email}` : ""}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* COLONNE DROITE (Éducation & Loisirs avec Timeline) */}
//         <div className="w-[45%] pl-8 pr-12 pt-10 pb-8 flex flex-col gap-8">
//           {/* Education Timeline */}
//           {forms.length > 0 && (
//             <div>
//               <h2
//                 className="text-[18px] font-serif mb-2"
//                 style={{ color: TEXT_GOLD }}
//               >
//                 Education
//               </h2>
//               <div className="w-full h-px bg-[#d5cfc4] mb-8"></div>

//               <div className="relative flex flex-col gap-6">
//                 {/* Ligne verticale de la timeline */}
//                 <div
//                   className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 z-0"
//                   style={{ backgroundColor: TEXT_GOLD }}
//                 ></div>

//                 {forms.map((form, i) => (
//                   <div
//                     key={i}
//                     className="flex flex-col items-center text-center relative z-10"
//                     style={{ backgroundColor: BG_TAN, padding: "4px 0" }}
//                   >
//                     <span
//                       className="text-[16px] font-serif mb-1"
//                       style={{ color: "#555" }}
//                     >
//                       {fmtDate(form.dateDebut).split(" ")[1]}
//                     </span>
//                     <h3
//                       className="text-[11px] font-serif font-bold"
//                       style={{ color: TEXT_GOLD }}
//                     >
//                       {form.diplome}
//                     </h3>
//                     <p className="text-[8px] font-bold text-zinc-800 italic mt-0.5 max-w-[80%]">
//                       {form.etablissement}
//                       {form.lieu ? ` / ${form.lieu}` : ""}
//                     </p>
//                     {form.description && (
//                       <p className="text-[8.5px] leading-[1.6] text-[#a1a1aa] text-justify">
//                         {form.description}
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Interests */}
//           {interestsList.length > 0 && (
//             <div className="mt-auto">
//               <h2
//                 className="text-[18px] font-serif mb-2"
//                 style={{ color: TEXT_GOLD }}
//               >
//                 Interests
//               </h2>
//               <div className="w-full h-px bg-[#d5cfc4] mb-4"></div>
//               <p className="text-[9px] text-zinc-700 leading-relaxed text-center">
//                 {interestsList.join(" • ")}
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* =========================================
//           5. BOTTOM SECTION (Bleu Marine - Compétences & Langues)
//           ========================================= */}
//       <div
//         className="h-[180px] w-full flex text-white"
//         style={{ backgroundColor: BG_NAVY }}
//       >
//         {/* Skills */}
//         <div className="w-[55%] pl-14 pr-8 pt-8 flex flex-col">
//           <h2 className="text-[18px] font-serif mb-2 text-white">Skills</h2>
//           <div className="w-full h-px bg-white/20 mb-5"></div>

//           <div className="grid grid-cols-2 gap-x-8 gap-y-4">
//             {comps.slice(0, 4).map((comp, i) => (
//               <div key={i}>
//                 <p className="text-[8px] text-white mb-1.5 truncate">
//                   {comp.nom}
//                 </p>
//                 <div className="w-full h-[4px] bg-white/30 rounded-none">
//                   <div
//                     className="h-full rounded-none"
//                     style={{
//                       width: `${comp.niveau}%`,
//                       backgroundColor: TEXT_GOLD,
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Languages */}
//         <div className="w-[45%] pl-8 pr-12 pt-8 flex flex-col">
//           <h2 className="text-[18px] font-serif mb-2 text-white">Languages</h2>
//           <div className="w-full h-px bg-white/20 mb-5"></div>

//           <div className="flex flex-col gap-4">
//             {langs.slice(0, 3).map((lang, i) => {
//               const pct =
//                 {
//                   Débutant: 20,
//                   Élémentaire: 40,
//                   Intermédiaire: 60,
//                   Avancé: 80,
//                   Courant: 90,
//                   Bilingue: 100,
//                 }[lang.niveau] || 50;
//               return (
//                 <div key={i}>
//                   <p className="text-[8px] text-white mb-1.5">{lang.nom}</p>
//                   <div className="w-full h-[4px] bg-white/30 rounded-none">
//                     <div
//                       className="h-full rounded-none"
//                       style={{ width: `${pct}%`, backgroundColor: TEXT_GOLD }}
//                     ></div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/templates/ElegantTemplate.tsx
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import { Phone, Mail, Globe, MapPin } from "lucide-react";

// ─── CONFIGURATION PAR DÉFAUT (Robustesse) ───
// Ici : primary = Or/Doré, secondary = Bleu Marine, background = Beige clair
const DEFAULT_DESIGN = {
  colors: {
    primary: "#c19b76", // TEXT_GOLD
    secondary: "#2b3147", // BG_NAVY
    background: "#f4f0ea", // BG_TAN
    text: "#3f3f46", // Gris foncé (zinc-700)
  },
  typography: {
    headingFont: "font-serif",
    bodyFont: "font-sans",
    h1Size: 42,
    h2Size: 18,
    pSize: 8.5,
  },
  spacing: { sectionGap: 32, itemGap: 24 },
  layout: { leftColWidth: 55, skillsStyle: "barres", showPhoto: true },
};

// ─── COMPOSANT POUR LES SKILLS ───
const SkillRenderer = ({
  niveau,
  styleType,
  color,
  bgTrackColor,
}: {
  niveau: number;
  styleType: string;
  color: string;
  bgTrackColor: string;
}) => {
  const activeCount = Math.round((niveau / 100) * 5);
  if (styleType === "points") {
    return (
      <div className="flex gap-1 mt-1">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: i < activeCount ? color : bgTrackColor }}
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
              color: i < activeCount ? color : bgTrackColor,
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
  // Par défaut : Barres rectangulaires fines pour ce template
  return (
    <div className="w-full h-[4px] rounded-none mt-1.5" style={{ backgroundColor: bgTrackColor }}>
      <div
        className="h-full rounded-none"
        style={{ width: `${niveau}%`, backgroundColor: color }}
      ></div>
    </div>
  );
};

export default function ElegantTemplate({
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

  const interestsList = cvData.loisirs
    ? cvData.loisirs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <div
      className={`w-[794px] min-h-[1123px] flex flex-col shadow-2xl relative bg-[#ffffff] ${design.typography.bodyFont}`}
      style={{ color: design.colors.text }}
    >
      {/* =========================================
          1. TOP BAR (Couleur Primaire - ex: Or)
          ========================================= */}
      <div
        className="h-[40px] w-full flex items-center justify-center gap-8 px-10"
        style={{ backgroundColor: design.colors.primary, color: "#ffffff" }}
      >
        {cvData.telephone && (
          <div className="flex items-center gap-1.5 font-medium" style={{ fontSize: design.typography.pSize + 0.5 }}>
            <Phone className="w-3 h-3" /> {cvData.telephone}
          </div>
        )}
        {cvData.email && (
          <div className="flex items-center gap-1.5 font-medium" style={{ fontSize: design.typography.pSize + 0.5 }}>
            <Mail className="w-3 h-3" /> {cvData.email}
          </div>
        )}
        {cvData.adresse && (
          <div className="flex items-center gap-1.5 font-medium" style={{ fontSize: design.typography.pSize + 0.5 }}>
            <MapPin className="w-3 h-3" /> {cvData.adresse}
          </div>
        )}
        {cvData.liensSociaux[0]?.url && (
          <div className="flex items-center gap-1.5 font-medium" style={{ fontSize: design.typography.pSize + 0.5 }}>
            <Globe className="w-3 h-3" />{" "}
            {cvData.liensSociaux[0].url.replace(/^https?:\/\//, "")}
          </div>
        )}
      </div>

      {/* =========================================
          2. HEADER (Couleur Secondaire - ex: Bleu Marine)
          ========================================= */}
      <div
        className="h-[160px] w-full pl-14 pt-10"
        style={{ backgroundColor: design.colors.secondary }}
      >
        <h1
          className={`${design.typography.headingFont} text-[#ffffff] leading-[1.1] uppercase tracking-wide`}
          style={{ fontSize: design.typography.h1Size }}
        >
          {cvData.prenom} <br /> {cvData.nom}
        </h1>
        <p
          className="text-[#ffffff] tracking-[0.3em] uppercase mt-4"
          style={{ fontSize: design.typography.pSize + 1.5 }}
        >
          {cvData.posteVise}
        </p>
      </div>

      {/* =========================================
          PHOTO (Superposée en absolute)
          ========================================= */}
      {design.layout.showPhoto && (
        <div
          className="absolute top-[80px] right-[45px] w-[220px] h-[260px] rounded-2xl overflow-hidden shadow-xl z-20 bg-[#e5e5e5]"
        >
          {cvData.photo && (
            <Image
              src={cvData.photo}
              alt="Profil"
              fill
              className="object-cover"
              unoptimized
            />
          )}
        </div>
      )}

      {/* =========================================
          3. ABOUT (Blanc, juste en dessous du header)
          ========================================= */}
      <div className="h-[140px] w-full bg-[#ffffff] pl-14 pt-6 pr-[300px] relative z-10">
        <h2
          className={`${design.typography.headingFont} mb-2`}
          style={{ fontSize: design.typography.h2Size, color: design.colors.primary }}
        >
          About
        </h2>
        <div className="w-[60%] h-px bg-[#d4d4d8] mb-3"></div>
        <p
          className="leading-[1.6] text-justify"
          style={{ fontSize: design.typography.pSize }}
        >
          {cvData.objectif}
        </p>

        {/* Infos personnelles discrètes */}
        {(cvData.dateNaissance ||
          cvData.nationalite ||
          cvData.situationFamiliale) && (
          <p
            className="mt-2 italic opacity-70"
            style={{ fontSize: design.typography.pSize - 0.5 }}
          >
            {[
              cvData.dateNaissance
                ? `Né(e) le ${fmtDate(cvData.dateNaissance)}${
                    cvData.lieuNaissance ? ` à ${cvData.lieuNaissance}` : ""
                  }`
                : null,
              cvData.nationalite,
              cvData.sexe,
              cvData.situationFamiliale,
            ]
              .filter(Boolean)
              .join(" • ")}
          </p>
        )}
      </div>

      {/* =========================================
          4. MIDDLE SECTION (Background personnalisé - ex: Beige)
          ========================================= */}
      <div className="flex-1 flex" style={{ backgroundColor: design.colors.background }}>
        
        {/* COLONNE GAUCHE (Expériences & Références) */}
        <div
          className="pl-14 pr-8 pt-10 pb-8 flex flex-col border-r"
          style={{
            width: `${design.layout.leftColWidth}%`,
            borderColor: "#d4d4d8", // Ligne de séparation douce
            gap: design.spacing.sectionGap,
          }}
        >
          {/* Work Experience */}
          {exps.length > 0 && (
            <div>
              <h2
                className={`${design.typography.headingFont} mb-2`}
                style={{ fontSize: design.typography.h2Size, color: design.colors.primary }}
              >
                Work Experience
              </h2>
              <div className="w-full h-px bg-[#d4d4d8] mb-6"></div>

              <div className="flex flex-col" style={{ gap: design.spacing.itemGap }}>
                {exps.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3
                        className={`${design.typography.headingFont} font-bold`}
                        style={{ fontSize: design.typography.pSize + 3.5, color: design.colors.primary }}
                      >
                        {exp.poste}
                      </h3>
                      <span
                        className={`${design.typography.headingFont}`}
                        style={{ fontSize: design.typography.pSize + 3.5, color: design.colors.primary }}
                      >
                        {fmtDate(exp.dateDebut).split(" ")[1] || "—"} -{" "}
                        {exp.actuel
                          ? "Present"
                          : fmtDate(exp.dateFin).split(" ")[1] || "—"}
                      </span>
                    </div>
                    <p
                      className="font-bold mb-1.5"
                      style={{ fontSize: design.typography.pSize + 0.5, color: design.colors.text }}
                    >
                      {exp.entreprise} {exp.lieu ? `(${exp.lieu})` : ""}
                    </p>
                    <div
                      className="leading-[1.6] text-justify opacity-90"
                      style={{ fontSize: design.typography.pSize }}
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

          {/* References */}
          {refs.length > 0 && (
            <div>
              <h2
                className={`${design.typography.headingFont} mb-2`}
                style={{ fontSize: design.typography.h2Size, color: design.colors.primary }}
              >
                References
              </h2>
              <div className="w-full h-px bg-[#d4d4d8] mb-4"></div>
              <div className="flex flex-col" style={{ gap: design.spacing.itemGap - 8 }}>
                {refs.map((ref, i) => (
                  <div key={i}>
                    <h3 className="font-bold" style={{ fontSize: design.typography.pSize + 1.5, color: design.colors.text }}>
                      {ref.nom}
                    </h3>
                    <p className="italic mb-0.5 opacity-80" style={{ fontSize: design.typography.pSize }}>
                      {ref.poste} - {ref.entreprise}
                    </p>
                    <p className="opacity-70" style={{ fontSize: design.typography.pSize - 0.5 }}>
                      P: {ref.telephone} {ref.email ? `| E: ${ref.email}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* COLONNE DROITE (Éducation & Loisirs) */}
        <div
          className="pl-8 pr-12 pt-10 pb-8 flex flex-col"
          style={{ width: `${100 - design.layout.leftColWidth}%`, gap: design.spacing.sectionGap }}
        >
          {/* Education Timeline */}
          {forms.length > 0 && (
            <div>
              <h2
                className={`${design.typography.headingFont} mb-2`}
                style={{ fontSize: design.typography.h2Size, color: design.colors.primary }}
              >
                Education
              </h2>
              <div className="w-full h-px bg-[#d4d4d8] mb-8"></div>

              <div className="relative flex flex-col gap-6">
                {/* Ligne verticale de la timeline centralisée */}
                <div
                  className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 z-0"
                  style={{ backgroundColor: design.colors.primary }}
                ></div>

                {forms.map((form, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center text-center relative z-10 py-1"
                    style={{ backgroundColor: design.colors.background }} // Cache la ligne sous le texte
                  >
                    <span
                      className={`${design.typography.headingFont} mb-1`}
                      style={{ fontSize: design.typography.pSize + 7.5, color: design.colors.text, opacity: 0.8 }}
                    >
                      {fmtDate(form.dateDebut).split(" ")[1]}
                    </span>
                    <h3
                      className={`${design.typography.headingFont} font-bold`}
                      style={{ fontSize: design.typography.pSize + 2.5, color: design.colors.primary }}
                    >
                      {form.diplome}
                    </h3>
                    <p className="font-bold italic mt-0.5 max-w-[80%]" style={{ fontSize: design.typography.pSize - 0.5, color: design.colors.text }}>
                      {form.etablissement}
                      {form.lieu ? ` / ${form.lieu}` : ""}
                    </p>
                    {form.description && (
                      <p className="leading-[1.6] text-justify opacity-80 mt-1" style={{ fontSize: design.typography.pSize }}>
                        {form.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interests */}
          {interestsList.length > 0 && (
            <div className="mt-auto">
              <h2
                className={`${design.typography.headingFont} mb-2`}
                style={{ fontSize: design.typography.h2Size, color: design.colors.primary }}
              >
                Interests
              </h2>
              <div className="w-full h-px bg-[#d4d4d8] mb-4"></div>
              <p className="leading-relaxed text-center opacity-90" style={{ fontSize: design.typography.pSize }}>
                {interestsList.join(" • ")}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* =========================================
          5. BOTTOM SECTION (Couleur Secondaire - Compétences & Langues)
          ========================================= */}
      <div
        className="flex min-h-[180px] w-full"
        style={{ backgroundColor: design.colors.secondary, color: "#ffffff" }}
      >
        {/* Skills */}
        <div className="pl-14 pr-8 pt-8 pb-8 flex flex-col" style={{ width: `${design.layout.leftColWidth}%` }}>
          <h2 className={`${design.typography.headingFont} mb-2 text-[#ffffff]`} style={{ fontSize: design.typography.h2Size }}>Skills</h2>
          <div className="w-full h-px bg-[#ffffff33] mb-5"></div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {comps.slice(0, 4).map((comp, i) => (
              <div key={i}>
                <p className="text-[#ffffff] mb-1.5 truncate" style={{ fontSize: design.typography.pSize - 0.5 }}>
                  {comp.nom}
                </p>
                <SkillRenderer 
                  niveau={comp.niveau} 
                  styleType={design.layout.skillsStyle} 
                  color={design.colors.primary} 
                  bgTrackColor="#ffffff4d" // Fond de barre blanc semi-transparent 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="pl-8 pr-12 pt-8 pb-8 flex flex-col" style={{ width: `${100 - design.layout.leftColWidth}%` }}>
          <h2 className={`${design.typography.headingFont} mb-2 text-[#ffffff]`} style={{ fontSize: design.typography.h2Size }}>Languages</h2>
          <div className="w-full h-px bg-[#ffffff33] mb-5"></div>

          <div className="flex flex-col gap-4">
            {langs.slice(0, 3).map((lang, i) => {
              const pct = { Débutant: 20, Élémentaire: 40, Intermédiaire: 60, Avancé: 80, Courant: 90, Bilingue: 100 }[lang.niveau] || 50;
              return (
                <div key={i}>
                  <p className="text-[#ffffff] mb-1.5" style={{ fontSize: design.typography.pSize - 0.5 }}>{lang.nom}</p>
                  <SkillRenderer 
                    niveau={pct} 
                    styleType={design.layout.skillsStyle} 
                    color={design.colors.primary} 
                    bgTrackColor="#ffffff4d"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
    </div>
  );
}