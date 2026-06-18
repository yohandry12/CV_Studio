// src/components/templates/CreatifTemplate.tsx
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
  Camera,
  Plane,
  Music,
  Book,
  Coffee,
  Heart,
  Gamepad2,
  Calendar,
  Flag,
  Users,
} from "lucide-react";

// ─── CONFIGURATION PAR DÉFAUT (Robustesse) ───
const DEFAULT_DESIGN = {
  colors: {
    primary: "#ffffff", // Texte principal, titres et icônes
    secondary: "#ffffff33", // Lignes séparatrices et bordures (blanc avec opacité)
    background: "#2a2c30", // Fond sombre
    text: "#d4d4d8", // Texte gris clair
  },
  typography: {
    headingFont: "font-serif",
    bodyFont: "font-sans",
    h1Size: 34,
    h2Size: 16,
    pSize: 9,
  },
  spacing: { sectionGap: 28, itemGap: 16 },
  layout: { leftColWidth: 33, skillsStyle: "barres", showPhoto: true },
};

// Fonction utilitaire pour attribuer une icône dynamique aux "Loisirs" (Interests)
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
  return <Heart className="w-3.5 h-3.5" />; // Défaut
};

// Fonction pour attribuer une icône aux réseaux sociaux
const getSocialIcon = (plateforme: string) => {
  const lower = plateforme.toLowerCase();
  if (lower.includes("behance"))
    return <span className="font-serif font-bold text-[10px]">Bē</span>;
  if (lower.includes("dribbble")) return <LinkIcon className="w-3 h-3" />;
  if (lower.includes("facebook")) return <LinkIcon className="w-3 h-3" />;
  if (lower.includes("linkedin")) return <LinkIcon className="w-3 h-3" />;
  if (lower.includes("twitter") || lower.includes("x"))
    return <LinkIcon className="w-3 h-3" />;
  if (lower.includes("instagram")) return <LinkIcon className="w-3 h-3" />;
  return <Globe className="w-3 h-3" />;
};

// ─── COMPOSANT POUR LES SKILLS ───
const SkillRenderer = ({
  niveau,
  styleType,
  color,
  secondaryColor,
}: {
  niveau: number;
  styleType: string;
  color: string;
  secondaryColor: string;
}) => {
  const activeCount = Math.round((niveau / 100) * 5);
  if (styleType === "points") {
    return (
      <div className="flex gap-1.5 mt-1.5">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: i < activeCount ? color : secondaryColor,
            }}
          />
        ))}
      </div>
    );
  }
  if (styleType === "etoiles") {
    return (
      <div className="flex gap-1 mt-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            style={{
              color: i < activeCount ? color : secondaryColor,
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
      className="w-full h-px relative flex items-center mt-1.5"
      style={{ backgroundColor: secondaryColor }}
    >
      <div
        style={{ width: `${niveau}%`, backgroundColor: color }}
        className="h-px relative"
      >
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full translate-x-1/2 shadow-[0_0_2px_rgba(0,0,0,0.5)]"
          style={{ backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
};

export default function CreatifTemplate({
  cvData: propCvData,
}: TemplateStaticProps) {
  const storeCvData = useCvStore().cvData;
  const cvData = propCvData ?? storeCvData;
  const design = cvData.design || DEFAULT_DESIGN;

  const socialLinks = cvData.liensSociaux.filter((l) => l.url.trim());
  const exps = cvData.experiences.filter((e) => e.poste.trim());
  const forms = cvData.formations.filter((f) => f.diplome.trim());
  const refs = cvData.references.filter((r) => r.nom.trim());
  const langs = cvData.langues.filter((l) => l.nom.trim());

  const allComps = cvData.competences.filter((c) => c.nom.trim());
  const halfLength = Math.ceil(allComps.length / 2);
  const softwareComps = allComps.slice(0, halfLength);
  const designSkills = allComps.slice(halfLength);

  const interestsList = cvData.loisirs
    ? cvData.loisirs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];

  return (
    <div
      className={`w-[794px] min-h-[1123px] flex ${design.typography.bodyFont} shadow-2xl relative overflow-hidden`}
      style={{
        backgroundColor: design.colors.background,
        color: design.colors.text,
      }}
    >
      {/* Ligne verticale centrale séparatrice */}
      <div
        className="absolute top-12 bottom-12 w-px"
        style={{
          left: `${design.layout.leftColWidth}%`,
          backgroundColor: design.colors.secondary,
        }}
      ></div>

      {/* =========================================
          COLONNE GAUCHE (Infos, Contact, Réseaux)
          ========================================= */}
      <div
        className="p-10 pr-8 flex flex-col z-10"
        style={{ width: `${design.layout.leftColWidth}%` }}
      >
        {/* Photo */}
        {design.layout.showPhoto && (
          <div
            className="w-full aspect-[4/5] overflow-hidden mb-8 relative border"
            style={{ borderColor: design.colors.secondary }}
          >
            {cvData.photo ? (
              <Image
                src={cvData.photo}
                alt="Profil"
                fill
                className="object-cover grayscale brightness-90 contrast-125"
                unoptimized
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: design.colors.secondary }}
              >
                <User className="w-16 h-16 opacity-50" />
              </div>
            )}
          </div>
        )}

        {/* Noms & Titre */}
        <div className="mb-8">
          <h1
            className={`${design.typography.headingFont} leading-[1.1] mb-3 tracking-wide`}
            style={{
              fontSize: design.typography.h1Size,
              color: design.colors.primary,
            }}
          >
            {cvData.prenom} <br /> {cvData.nom}
          </h1>
          <p
            className="uppercase tracking-[0.25em] opacity-80"
            style={{ fontSize: design.typography.pSize }}
          >
            {cvData.posteVise || "Professionnel"}
          </p>
        </div>

        {/* Ligne horizontale sous le titre */}
        <div
          className="w-[80%] h-px mb-8"
          style={{ backgroundColor: design.colors.secondary }}
        ></div>

        {/* Contact */}
        <div className="mb-8">
          <h2
            className={`${design.typography.headingFont} mb-5`}
            style={{
              fontSize: design.typography.h2Size,
              color: design.colors.primary,
            }}
          >
            Contact
          </h2>
          <div
            className="flex flex-col"
            style={{ gap: design.spacing.itemGap - 4 }}
          >
            {cvData.telephone && (
              <div className="flex gap-3 items-center">
                <div
                  className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                  style={{ borderColor: design.colors.secondary }}
                >
                  <Phone
                    className="w-3 h-3"
                    style={{ color: design.colors.primary }}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="font-semibold uppercase tracking-wider mb-0.5"
                    style={{
                      fontSize: design.typography.pSize - 1.5,
                      color: design.colors.primary,
                    }}
                  >
                    Phone
                  </span>
                  <span style={{ fontSize: design.typography.pSize }}>
                    {cvData.telephone}
                  </span>
                </div>
              </div>
            )}
            {cvData.email && (
              <div className="flex gap-3 items-center">
                <div
                  className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                  style={{ borderColor: design.colors.secondary }}
                >
                  <Mail
                    className="w-3 h-3"
                    style={{ color: design.colors.primary }}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="font-semibold uppercase tracking-wider mb-0.5"
                    style={{
                      fontSize: design.typography.pSize - 1.5,
                      color: design.colors.primary,
                    }}
                  >
                    E-mail
                  </span>
                  <span
                    className="w-32 truncate"
                    style={{ fontSize: design.typography.pSize }}
                  >
                    {cvData.email}
                  </span>
                </div>
              </div>
            )}
            {cvData.adresse && (
              <div className="flex gap-3 items-center">
                <div
                  className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                  style={{ borderColor: design.colors.secondary }}
                >
                  <MapPin
                    className="w-3 h-3"
                    style={{ color: design.colors.primary }}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="font-semibold uppercase tracking-wider mb-0.5"
                    style={{
                      fontSize: design.typography.pSize - 1.5,
                      color: design.colors.primary,
                    }}
                  >
                    Address
                  </span>
                  <span style={{ fontSize: design.typography.pSize }}>
                    {cvData.adresse}
                  </span>
                </div>
              </div>
            )}
            {/* Infos Personnelles */}
            {(cvData.dateNaissance ||
              cvData.nationalite ||
              cvData.sexe ||
              cvData.situationFamiliale) && (
              <div className="pt-4">
                <h2
                  className={`${design.typography.headingFont} mb-5`}
                  style={{
                    fontSize: design.typography.h2Size - 2,
                    color: design.colors.primary,
                  }}
                >
                  Personal Info
                </h2>
                <div
                  className="flex flex-col"
                  style={{ gap: design.spacing.itemGap - 4 }}
                >
                  {cvData.dateNaissance && (
                    <div className="flex gap-3 items-center">
                      <div
                        className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                        style={{ borderColor: design.colors.secondary }}
                      >
                        <Calendar
                          className="w-3 h-3"
                          style={{ color: design.colors.primary }}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span
                          className="font-semibold uppercase tracking-wider mb-0.5"
                          style={{
                            fontSize: design.typography.pSize - 1.5,
                            color: design.colors.primary,
                          }}
                        >
                          Naissance
                        </span>
                        <span style={{ fontSize: design.typography.pSize }}>
                          {fmtDate(cvData.dateNaissance)}{" "}
                          {cvData.lieuNaissance
                            ? `à ${cvData.lieuNaissance}`
                            : ""}
                        </span>
                      </div>
                    </div>
                  )}
                  {cvData.nationalite && (
                    <div className="flex gap-3 items-center">
                      <div
                        className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                        style={{ borderColor: design.colors.secondary }}
                      >
                        <Flag
                          className="w-3 h-3"
                          style={{ color: design.colors.primary }}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span
                          className="font-semibold uppercase tracking-wider mb-0.5"
                          style={{
                            fontSize: design.typography.pSize - 1.5,
                            color: design.colors.primary,
                          }}
                        >
                          Nationalité
                        </span>
                        <span style={{ fontSize: design.typography.pSize }}>
                          {cvData.nationalite}
                        </span>
                      </div>
                    </div>
                  )}
                  {(cvData.sexe || cvData.situationFamiliale) && (
                    <div className="flex gap-3 items-center">
                      <div
                        className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                        style={{ borderColor: design.colors.secondary }}
                      >
                        <Users
                          className="w-3 h-3"
                          style={{ color: design.colors.primary }}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span
                          className="font-semibold uppercase tracking-wider mb-0.5"
                          style={{
                            fontSize: design.typography.pSize - 1.5,
                            color: design.colors.primary,
                          }}
                        >
                          Statut
                        </span>
                        <span style={{ fontSize: design.typography.pSize }}>
                          {[cvData.sexe, cvData.situationFamiliale]
                            .filter(Boolean)
                            .join(" - ")}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Socials Media */}
        {socialLinks.length > 0 && (
          <div className="mt-8">
            <h2
              className={`${design.typography.headingFont} mb-5`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              Socials Media
            </h2>
            <div
              className="flex flex-col"
              style={{ gap: design.spacing.itemGap - 4 }}
            >
              {socialLinks.map((link, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <div
                    className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                    style={{
                      borderColor: design.colors.secondary,
                      color: design.colors.primary,
                    }}
                  >
                    {getSocialIcon(link.plateforme)}
                  </div>
                  <div className="flex flex-col">
                    <span
                      className="font-semibold"
                      style={{
                        fontSize: design.typography.pSize,
                        color: design.colors.primary,
                      }}
                    >
                      {link.plateforme}
                    </span>
                    <span
                      className="mt-0.5 w-32 truncate opacity-80"
                      style={{ fontSize: design.typography.pSize - 1.5 }}
                    >
                      {link.url.replace(/^https?:\/\//, "")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* =========================================
          COLONNE DROITE (Détails CV)
          ========================================= */}
      <div className="flex-1 p-10 pl-12 flex flex-col z-10">
        {/* Summary */}
        {cvData.objectif && (
          <div className="mb-7">
            <h2
              className={`${design.typography.headingFont} mb-3`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              Summary
            </h2>
            <p
              className="leading-[1.7] text-justify opacity-90"
              style={{ fontSize: design.typography.pSize }}
            >
              {cvData.objectif}
            </p>
          </div>
        )}

        {/* Experience */}
        {exps.length > 0 && (
          <div className="mb-7">
            <h2
              className={`${design.typography.headingFont} mb-4`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              Experience
            </h2>
            <div
              className="flex flex-col"
              style={{ gap: design.spacing.itemGap }}
            >
              {exps.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-1">
                    <h3
                      className="font-bold"
                      style={{
                        fontSize: design.typography.pSize + 1,
                        color: design.colors.primary,
                      }}
                    >
                      {exp.poste}
                    </h3>
                    <span
                      className="opacity-70"
                      style={{ fontSize: design.typography.pSize - 0.5 }}
                    >
                      {fmtDate(exp.dateDebut).split(" ")[1]} -{" "}
                      {exp.actuel
                        ? "Présent"
                        : fmtDate(exp.dateFin).split(" ")[1]}
                    </span>
                  </div>
                  <p
                    className="italic mb-2 opacity-80"
                    style={{ fontSize: design.typography.pSize }}
                  >
                    {exp.entreprise}
                    {exp.lieu ? ` / ${exp.lieu}` : ""}
                  </p>
                  <div
                    className="leading-[1.6] text-justify opacity-90"
                    style={{ fontSize: design.typography.pSize - 0.5 }}
                  >
                    {exp.description.split("\n").map((line, idx) => (
                      <p key={idx} className="mb-1">
                        {line.replace(/^[-•]\s*/, "")}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {forms.length > 0 && (
          <div className="mb-8">
            <h2
              className={`${design.typography.headingFont} mb-4`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              Education
            </h2>
            <div
              className="flex flex-col"
              style={{ gap: design.spacing.itemGap }}
            >
              {forms.map((form, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-1">
                    <h3
                      className="font-bold"
                      style={{
                        fontSize: design.typography.pSize + 1,
                        color: design.colors.primary,
                      }}
                    >
                      {form.diplome}
                    </h3>
                    <span
                      className="opacity-70"
                      style={{ fontSize: design.typography.pSize - 0.5 }}
                    >
                      {fmtDate(form.dateDebut).split(" ")[1]}
                    </span>
                  </div>
                  <p
                    className="italic mb-1.5 opacity-80"
                    style={{ fontSize: design.typography.pSize }}
                  >
                    {form.etablissement}
                    {form.lieu ? ` / ${form.lieu}` : ""}
                  </p>
                  {form.description && (
                    <p
                      className="leading-[1.6] text-justify opacity-90"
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

        {/* Software & Languages (2 colonnes) */}
        <div className="grid grid-cols-2 gap-10 mb-8">
          {/* Software */}
          <div>
            <h2
              className={`${design.typography.headingFont} mb-4`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              Software
            </h2>
            <div
              className="flex flex-col"
              style={{ gap: design.spacing.itemGap - 4 }}
            >
              {softwareComps.map((comp, i) => (
                <div key={i}>
                  <p
                    className="mb-1.5"
                    style={{
                      fontSize: design.typography.pSize - 0.5,
                      color: design.colors.primary,
                    }}
                  >
                    {comp.nom}
                  </p>
                  <SkillRenderer
                    niveau={comp.niveau}
                    styleType={design.layout.skillsStyle}
                    color={design.colors.primary}
                    secondaryColor={design.colors.secondary}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2
              className={`${design.typography.headingFont} mb-4`}
              style={{
                fontSize: design.typography.h2Size,
                color: design.colors.primary,
              }}
            >
              Languages
            </h2>
            <div
              className="flex flex-col"
              style={{ gap: design.spacing.itemGap - 4 }}
            >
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
                  <div key={i}>
                    <p
                      className="mb-1.5"
                      style={{
                        fontSize: design.typography.pSize - 0.5,
                        color: design.colors.primary,
                      }}
                    >
                      {lang.nom}
                    </p>
                    <SkillRenderer
                      niveau={pct}
                      styleType={design.layout.skillsStyle}
                      color={design.colors.primary}
                      secondaryColor={design.colors.secondary}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interests & Design Skills (2 colonnes) */}
        <div className="grid grid-cols-2 gap-10">
          {/* Interests */}
          {interestsList.length > 0 && (
            <div>
              <h2
                className={`${design.typography.headingFont} mb-5`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Interests
              </h2>
              <div className="grid grid-cols-3 gap-y-4 gap-x-2">
                {interestsList.map((interest, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: design.colors.primary,
                        color: design.colors.background,
                      }}
                    >
                      {getInterestIcon(interest)}
                    </div>
                    <span
                      className="capitalize"
                      style={{
                        fontSize: design.typography.pSize - 1.5,
                        color: design.colors.primary,
                      }}
                    >
                      {interest}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Design Skills */}
          {designSkills.length > 0 && (
            <div>
              <h2
                className={`${design.typography.headingFont} mb-4`}
                style={{
                  fontSize: design.typography.h2Size,
                  color: design.colors.primary,
                }}
              >
                Design Skills
              </h2>
              <ul className="space-y-2">
                {designSkills.map((skill, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="leading-none mt-[3px]"
                      style={{
                        fontSize: "6px",
                        color: design.colors.primary,
                      }}
                    >
                      &#9670;
                    </span>
                    <span style={{ fontSize: design.typography.pSize }}>
                      {skill.nom}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
