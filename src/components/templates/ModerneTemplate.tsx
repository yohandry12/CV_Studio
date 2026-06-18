// src/components/templates/ModerneTemplate.tsx
"use client";

import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { TemplateStaticProps } from "./types";
import { fmtDate } from "../../lib/cv-utils";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  User,
  Link as LinkIcon,
  Calendar,
  Flag,
  Users,
  Camera,
  Plane,
  Music,
  Book,
  Coffee,
  Heart,
  Gamepad2,
} from "lucide-react";

// ─── CONFIGURATION PAR DÉFAUT (Robustesse) ───
const DEFAULT_DESIGN = {
  colors: {
    primary: "#f0a500", // Accent Orange
    secondary: "#2d2d2d", // Sidebar Sombre
    background: "#ffffff", // Fond de la zone principale
    text: "#2d2d2d", // Texte principal
  },
  typography: {
    headingFont: "font-sans",
    bodyFont: "font-sans",
    h1Size: 26,
    h2Size: 14,
    pSize: 9,
  },
  spacing: { sectionGap: 24, itemGap: 16 },
  layout: { leftColWidth: 28, skillsStyle: "barres", showPhoto: true },
};

type DesignConfig = typeof DEFAULT_DESIGN;

// ─── COMPOSANTS INTERNES RÉUTILISABLES ───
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
            style={{ backgroundColor: i < activeCount ? color : "#555555" }}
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
              color: i < activeCount ? color : "#555555",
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
    <div
      className="w-full h-[5px] rounded-full mt-1.5"
      style={{ background: "#444444" }}
    >
      <div
        className="h-full rounded-full"
        style={{ width: `${niveau}%`, background: color }}
      />
    </div>
  );
};

// Les Bandeaux de Titres (Sortis du composant principal)
const SectionBand = ({
  title,
  design,
}: {
  title: string;
  design: DesignConfig;
}) => (
  <div
    className="flex items-center justify-center py-[5px] px-4 mb-4 mt-2"
    style={{ background: design.colors.primary }}
  >
    <span
      className={`${design.typography.headingFont} font-bold tracking-[0.3em] uppercase text-[#ffffff]`}
      style={{ fontSize: design.typography.h2Size - 4 }}
    >
      {title}
    </span>
  </div>
);

// L'élément de la Timeline (Sorti du composant principal)
const TimelineEntry = ({
  dateRange,
  title,
  subtitle,
  description,
  design,
}: {
  dateRange: string;
  title: string;
  subtitle?: string;
  description?: string;
  design: DesignConfig;
}) => (
  <div className="flex gap-3 mb-5">
    <div className="flex flex-col items-end flex-shrink-0 w-[68px]">
      <span
        className="font-bold leading-tight text-right text-[#52525b]"
        style={{ fontSize: design.typography.pSize - 0.5 }}
      >
        {dateRange}
      </span>
      <div
        className="w-[8px] h-[8px] mt-1 flex-shrink-0"
        style={{ background: design.colors.primary }}
      />
    </div>
    <div className="flex flex-col items-center">
      <div className="w-px flex-1" style={{ background: "#e0e0e0" }} />
    </div>
    <div className="flex-1 pb-1">
      <p
        className={`${design.typography.headingFont} font-bold leading-tight`}
        style={{
          fontSize: design.typography.pSize + 1.5,
          color: design.colors.text,
        }}
      >
        {title}
      </p>
      {subtitle && (
        <p
          className="font-medium mt-0.5 text-[#888888]"
          style={{ fontSize: design.typography.pSize }}
        >
          {subtitle}
        </p>
      )}
      {description && (
        <div
          className="leading-[1.6] text-[#666666] mt-1.5 text-justify"
          style={{ fontSize: design.typography.pSize - 0.5 }}
        >
          {description.split("\n").map((line, idx) => (
            <p key={idx} className="mb-0.5">
              {line.replace(/^[-•]\s*/, "")}
            </p>
          ))}
        </div>
      )}
    </div>
  </div>
);

const getInterestIcon = (interest: string) => {
  const lower = interest.toLowerCase();
  if (lower.includes("sport") || lower.includes("foot"))
    return <span className="text-[12px]">⚽</span>;
  if (lower.includes("jeu") || lower.includes("game"))
    return <Gamepad2 className="w-3.5 h-3.5" />;
  if (lower.includes("voyage") || lower.includes("travel"))
    return <Plane className="w-3.5 h-3.5" />;
  if (lower.includes("musique") || lower.includes("chant"))
    return <Music className="w-3.5 h-3.5" />;
  if (lower.includes("lecture") || lower.includes("livre"))
    return <Book className="w-3.5 h-3.5" />;
  if (lower.includes("photo")) return <Camera className="w-3.5 h-3.5" />;
  if (lower.includes("café") || lower.includes("cuisine"))
    return <Coffee className="w-3.5 h-3.5" />;
  return <Heart className="w-3.5 h-3.5" />;
};

const getSocialIcon = (plateforme: string) => {
  const lower = plateforme.toLowerCase();
  if (lower.includes("instagram")) return <LinkIcon className="w-3 h-3" />;
  if (lower.includes("twitter") || lower.includes("x"))
    return <LinkIcon className="w-3 h-3" />;
  return <Globe className="w-3 h-3" />;
};

export default function ModerneTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const allComps = cvData.competences.filter((c) => c.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());
  const refs = cvData.references.filter((r) => r.nom.trim());

  const interestsList = cvData.loisirs
    ? cvData.loisirs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 6)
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

  const socialLinks = cvData.liensSociaux.filter((l) => l.url.trim());

  return (
    <div
      className={`w-[794px] min-h-[1123px] flex shadow-2xl overflow-hidden ${design.typography.bodyFont}`}
      style={{ backgroundColor: design.colors.background }}
    >
      {/* ═══════════════════════════════════════════════
          COLONNE GAUCHE — contenu principal (blanc)
          ═══════════════════════════════════════════════ */}
      <div
        className="flex flex-col"
        style={{ width: `${100 - design.layout.leftColWidth}%`, minWidth: 0 }}
      >
        <div
          className="flex items-center gap-0 relative"
          style={{ minHeight: 140 }}
        >
          {design.layout.showPhoto && (
            <div
              className="w-[140px] h-[140px] flex-shrink-0 flex items-center justify-center relative overflow-hidden"
              style={{ background: design.colors.primary }}
            >
              {cvData.photo ? (
                <div
                  className="w-[108px] h-[108px] rounded-full overflow-hidden border-[4px] relative shadow-lg"
                  style={{ borderColor: design.colors.secondary }}
                >
                  <Image
                    src={cvData.photo}
                    alt="Profil"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div
                  className="w-[108px] h-[108px] rounded-full border-[4px] flex items-center justify-center shadow-lg"
                  style={{
                    borderColor: design.colors.secondary,
                    background: "#ffffff33",
                  }}
                >
                  <User className="w-12 h-12 text-[#ffffff]" />
                </div>
              )}
            </div>
          )}

          <div className="flex-1 px-7 py-5">
            <h1
              className={`${design.typography.headingFont} font-extrabold uppercase tracking-wide leading-tight`}
              style={{
                fontSize: design.typography.h1Size,
                color: design.colors.text,
              }}
            >
              {cvData.prenom || "Prénom"} <br />
              <span style={{ color: design.colors.text }}>
                {cvData.nom || "NOM"}
              </span>
            </h1>
            <p
              className="uppercase tracking-[0.2em] font-medium mt-1.5 text-[#888888]"
              style={{ fontSize: design.typography.pSize + 2 }}
            >
              {cvData.posteVise || "Votre titre professionnel"}
            </p>
          </div>

          <div
            className="w-[36px] h-full flex-shrink-0"
            style={{ background: design.colors.secondary }}
          />
        </div>

        <div
          className="flex-1 px-8 pt-6 pb-8 flex flex-col"
          style={{ gap: design.spacing.sectionGap - 8 }}
        >
          {cvData.objectif && (
            <div>
              {/* Utilisation propre du composant avec la prop "design" */}
              <SectionBand title="Profile" design={design} />
              <p
                className="text-[#555555] leading-[1.7] text-justify px-2"
                style={{ fontSize: design.typography.pSize + 1 }}
              >
                {cvData.objectif}
              </p>
            </div>
          )}

          {exps.length > 0 && (
            <div>
              <SectionBand title="Experience" design={design} />
              <div
                className="flex flex-col"
                style={{ gap: design.spacing.itemGap - 8 }}
              >
                {exps.map((exp, i) => (
                  <TimelineEntry
                    key={i}
                    design={design}
                    dateRange={`${fmtDate(exp.dateDebut).split(" ")[1] || "—"} - ${
                      exp.actuel
                        ? "Présent"
                        : fmtDate(exp.dateFin).split(" ")[1] || "—"
                    }`}
                    title={exp.poste}
                    subtitle={`${exp.entreprise}${
                      exp.lieu ? ` — ${exp.lieu}` : ""
                    }`}
                    description={exp.description}
                  />
                ))}
              </div>
            </div>
          )}

          {forms.length > 0 && (
            <div>
              <SectionBand title="Education" design={design} />
              <div
                className="flex flex-col"
                style={{ gap: design.spacing.itemGap - 8 }}
              >
                {forms.map((form, i) => (
                  <TimelineEntry
                    key={i}
                    design={design}
                    dateRange={`${fmtDate(form.dateDebut).split(" ")[1]}`}
                    title={form.diplome}
                    subtitle={`${form.etablissement}${
                      form.lieu ? ` — ${form.lieu}` : ""
                    }`}
                    description={form.description}
                  />
                ))}
              </div>
            </div>
          )}

          {refs.length > 0 && (
            <div>
              <SectionBand title="References" design={design} />
              <div className="grid grid-cols-2 gap-6 px-2 pt-2">
                {refs.map((ref, i) => (
                  <div key={i} className="flex flex-col">
                    <span
                      className={`${design.typography.headingFont} font-bold mb-0.5`}
                      style={{
                        fontSize: design.typography.pSize + 1.5,
                        color: design.colors.text,
                      }}
                    >
                      {ref.nom}
                    </span>
                    <span
                      className="text-[#888888] font-medium mb-1.5"
                      style={{ fontSize: design.typography.pSize }}
                    >
                      {ref.poste}
                      {ref.entreprise ? ` / ${ref.entreprise}` : ""}
                    </span>
                    {ref.telephone && (
                      <span
                        className="text-[#666666] flex items-center gap-1.5 mb-0.5"
                        style={{ fontSize: design.typography.pSize - 0.5 }}
                      >
                        <Phone
                          className="w-2.5 h-2.5"
                          style={{ color: design.colors.primary }}
                        />{" "}
                        {ref.telephone}
                      </span>
                    )}
                    {ref.email && (
                      <span
                        className="text-[#666666] flex items-center gap-1.5"
                        style={{ fontSize: design.typography.pSize - 0.5 }}
                      >
                        <Mail
                          className="w-2.5 h-2.5"
                          style={{ color: design.colors.primary }}
                        />{" "}
                        {ref.email}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          COLONNE DROITE — sidebar sombre
          ═══════════════════════════════════════════════ */}
      <div
        className="flex-shrink-0 flex flex-col pt-[140px]"
        style={{
          width: `${design.layout.leftColWidth}%`,
          background: design.colors.secondary,
        }}
      >
        <div className="px-5 pb-5">
          <div
            className="border mb-5 flex items-center justify-center py-[5px]"
            style={{ borderColor: "#ffffff", borderWidth: "1px" }}
          >
            <span
              className={`${design.typography.headingFont} font-bold tracking-[0.25em] uppercase text-[#ffffff]`}
              style={{ fontSize: design.typography.pSize }}
            >
              Contact Info
            </span>
          </div>

          <div
            className="flex flex-col"
            style={{ gap: design.spacing.itemGap - 4 }}
          >
            {cvData.adresse && (
              <div className="flex gap-2.5 items-start">
                <MapPin
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: design.colors.primary }}
                />
                <div>
                  <p
                    className="font-bold uppercase text-[#ffffff] tracking-wider mb-0.5"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    Adresse
                  </p>
                  <p
                    className="leading-[1.4] text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    {cvData.adresse}
                  </p>
                </div>
              </div>
            )}
            {cvData.telephone && (
              <div className="flex gap-2.5 items-start">
                <Phone
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: design.colors.primary }}
                />
                <div>
                  <p
                    className="font-bold uppercase text-[#ffffff] tracking-wider mb-0.5"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    Téléphone
                  </p>
                  <p
                    className="leading-[1.4] text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    {cvData.telephone}
                  </p>
                </div>
              </div>
            )}
            {cvData.email && (
              <div className="flex gap-2.5 items-start">
                <Globe
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: design.colors.primary }}
                />
                <div>
                  <p
                    className="font-bold uppercase text-[#ffffff] tracking-wider mb-0.5"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    E-mail
                  </p>
                  <p
                    className="break-all leading-[1.4] text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    {cvData.email}
                  </p>
                </div>
              </div>
            )}

            {(cvData.dateNaissance || cvData.nationalite || cvData.sexe) && (
              <div className="w-full h-px my-1 bg-[#424242]" />
            )}

            {cvData.dateNaissance && (
              <div className="flex gap-2.5 items-start">
                <Calendar
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: design.colors.primary }}
                />
                <div>
                  <p
                    className="font-bold uppercase text-[#ffffff] tracking-wider mb-0.5"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    Naissance
                  </p>
                  <p
                    className="leading-[1.4] text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    {fmtDate(cvData.dateNaissance)}{" "}
                    {cvData.lieuNaissance ? `à ${cvData.lieuNaissance}` : ""}
                  </p>
                </div>
              </div>
            )}
            {cvData.nationalite && (
              <div className="flex gap-2.5 items-start">
                <Flag
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: design.colors.primary }}
                />
                <div>
                  <p
                    className="font-bold uppercase text-[#ffffff] tracking-wider mb-0.5"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    Nationalité
                  </p>
                  <p
                    className="leading-[1.4] text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    {cvData.nationalite}
                  </p>
                </div>
              </div>
            )}
            {(cvData.sexe || cvData.situationFamiliale) && (
              <div className="flex gap-2.5 items-start">
                <Users
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: design.colors.primary }}
                />
                <div>
                  <p
                    className="font-bold uppercase text-[#ffffff] tracking-wider mb-0.5"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    Statut
                  </p>
                  <p
                    className="leading-[1.4] text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1 }}
                  >
                    {[cvData.sexe, cvData.situationFamiliale]
                      .filter(Boolean)
                      .join(" - ")}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mx-5 h-px mb-5" style={{ background: "#444444" }} />

        {allComps.length > 0 && (
          <div className="px-5 pb-5">
            <div
              className="border mb-5 flex items-center justify-center py-[5px]"
              style={{ borderColor: "#ffffff", borderWidth: "1px" }}
            >
              <span
                className={`${design.typography.headingFont} font-bold tracking-[0.25em] uppercase text-[#ffffff]`}
                style={{ fontSize: design.typography.pSize }}
              >
                Pro Skills
              </span>
            </div>
            {allComps.map((comp, i) => (
              <div key={i} className="mb-3">
                <p
                  className="uppercase tracking-widest font-semibold mb-1 text-[#aaaaaa]"
                  style={{ fontSize: design.typography.pSize }}
                >
                  {comp.nom}
                </p>
                <SkillRenderer
                  niveau={comp.niveau}
                  styleType={design.layout.skillsStyle}
                  color={design.colors.primary}
                />
              </div>
            ))}
          </div>
        )}

        {langs.length > 0 && (
          <div className="px-5 pb-5">
            <div
              className="border mb-5 flex items-center justify-center py-[5px]"
              style={{ borderColor: "#ffffff", borderWidth: "1px" }}
            >
              <span
                className={`${design.typography.headingFont} font-bold tracking-[0.25em] uppercase text-[#ffffff]`}
                style={{ fontSize: design.typography.pSize }}
              >
                Languages
              </span>
            </div>
            {langs.map((lang, i) => (
              <div key={i} className="mb-3">
                <p
                  className="uppercase tracking-widest font-semibold mb-1 text-[#aaaaaa]"
                  style={{ fontSize: design.typography.pSize }}
                >
                  {lang.nom}
                </p>
                <SkillRenderer
                  niveau={levelToPercent(lang.niveau)}
                  styleType={design.layout.skillsStyle}
                  color={design.colors.primary}
                />
              </div>
            ))}
          </div>
        )}

        {interestsList.length > 0 && (
          <div className="px-5 pb-5">
            <div
              className="border mb-5 flex items-center justify-center py-[5px]"
              style={{ borderColor: "#ffffff", borderWidth: "1px" }}
            >
              <span
                className={`${design.typography.headingFont} font-bold tracking-[0.25em] uppercase text-[#ffffff]`}
                style={{ fontSize: design.typography.pSize }}
              >
                Interests
              </span>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              {interestsList.map((interest, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#ffffff]"
                    style={{ border: `1px solid ${design.colors.primary}` }}
                  >
                    {getInterestIcon(interest)}
                  </div>
                  <span
                    className="uppercase text-[#aaaaaa]"
                    style={{ fontSize: design.typography.pSize - 1.5 }}
                  >
                    {interest}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {socialLinks.length > 0 && (
          <div className="mt-auto px-5 py-6 flex gap-3 justify-center border-t border-[#444444]">
            {socialLinks.slice(0, 4).map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: "#444444",
                  color: "#ffffff",
                  borderRadius: "2px",
                }}
              >
                {getSocialIcon(link.plateforme)}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
