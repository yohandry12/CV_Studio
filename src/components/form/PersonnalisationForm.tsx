// src/components/form/PersonnalisationForm.tsx
"use client";

import { useCvStore } from "../../store/useCvStore";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";
import { Palette, Type, LayoutTemplate, Info } from "lucide-react";
import type { CvData } from "../../types/cv";
import { CV_FONT_OPTIONS } from "../../lib/templates";

// On extrait le type Design directement depuis CvData — source unique de vérité
type Design = NonNullable<CvData["design"]>;

export default function PersonnalisationForm() {
  const { cvData, updateField } = useCvStore();
  const design = cvData.design;

  const updateDesign = <K extends keyof Design, F extends keyof Design[K]>(
    category: K,
    field: F,
    value: Design[K][F],
  ) => {
    if (!design) return;
    updateField("design", {
      ...design,
      [category]: {
        ...design[category],
        [field]: value,
      },
    });
  };

  if (!design) return null;

  // Applique une police unique à tout le CV (titres + texte).
  const setGlobalFont = (cls: string) => {
    updateField("design", {
      ...design,
      typography: { ...design.typography, headingFont: cls, bodyFont: cls },
    });
  };
  const globalFont =
    design.typography.headingFont === design.typography.bodyFont
      ? design.typography.headingFont
      : "";

  const FONT_GROUPS = ["Sans-serif", "Serif", "Display", "Mono"] as const;
  const renderFontOptions = () =>
    FONT_GROUPS.map((g) => (
      <optgroup key={g} label={g}>
        {CV_FONT_OPTIONS.filter((o) => o.group === g).map((o) => (
          <option key={o.id} value={o.cls}>
            {o.label}
          </option>
        ))}
      </optgroup>
    ));

  const selectClass =
    "flex h-9 w-full items-center justify-between rounded-md border border-line bg-paper px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-violet";

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-base font-semibold text-ink">
          Personnalisation Visuelle
        </h2>
        <p className="text-xs text-ink-soft mt-0.5">
          Adaptez les couleurs, la typographie et la mise en page de votre CV.
        </p>
      </div>

      {/* ── COULEURS ─────────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-line pb-2">
          <Palette className="w-4 h-4 text-violet" />
          <h3 className="text-sm font-semibold text-ink">Couleurs</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {(
            [
              { field: "primary", label: "Couleur principale" },
              { field: "secondary", label: "Couleur secondaire" },
              { field: "background", label: "Couleur de fond" },
              { field: "text", label: "Couleur du texte" },
            ] as const
          ).map(({ field, label }) => (
            <div key={field} className="space-y-2">
              <Label className="text-xs text-ink-soft">{label}</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={design.colors[field]}
                  onChange={(e) =>
                    updateDesign("colors", field, e.target.value)
                  }
                  className="w-8 h-8 rounded cursor-pointer border-0 p-0"
                />
                <span className="text-xs text-ink-soft">
                  {design.colors[field]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TYPOGRAPHIE ──────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-line pb-2">
          <Type className="w-4 h-4 text-violet" />
          <h3 className="text-sm font-semibold text-ink">Typographie</h3>
        </div>
        <p className="text-[11px] text-ink-soft italic">
          Ajustez les tailles de polices et les espacements pour optimiser la
          lisibilité et l&apos;esthétique de votre CV.
        </p>

        {/* Police globale : s'applique à tout le CV */}
        <div className="space-y-1.5">
          <Label className="text-xs text-ink-soft">
            Police du CV (tout le document)
          </Label>
          <select
            value={globalFont}
            onChange={(e) => setGlobalFont(e.target.value)}
            className={selectClass}
          >
            {globalFont === "" && (
              <option value="" disabled>
                Polices mixtes (personnalisé)
              </option>
            )}
            {renderFontOptions()}
          </select>
          <p className="text-[11px] text-ink-soft">
            S&apos;applique à l&apos;intégralité du CV. Affinez les titres et le
            texte séparément ci-dessous si besoin.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-ink-soft">Police des titres</Label>
            <select
              value={design.typography.headingFont}
              onChange={(e) =>
                updateDesign("typography", "headingFont", e.target.value)
              }
              className={selectClass}
            >
              {renderFontOptions()}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-ink-soft">Police du texte</Label>
            <select
              value={design.typography.bodyFont}
              onChange={(e) =>
                updateDesign("typography", "bodyFont", e.target.value)
              }
              className={selectClass}
            >
              {renderFontOptions()}
            </select>
          </div>
        </div>

        {/* Sliders taille de police */}
        <div className="space-y-5 pt-2">
          {(
            [
              {
                field: "h1Size",
                label: "Taille du Nom (Titre principal)",
                min: 24,
                max: 48,
                step: 1,
              },
              {
                field: "h2Size",
                label: "Taille des rubriques",
                min: 12,
                max: 24,
                step: 1,
              },
              {
                field: "pSize",
                label: "Taille du texte (Paragraphes)",
                min: 7,
                max: 12,
                step: 0.5,
              },
            ] as const
          ).map(({ field, label, min, max, step }) => (
            <div key={field} className="space-y-2">
              <div className="flex justify-between">
                <Label className="text-xs text-ink-soft">{label}</Label>
                <span className="text-xs text-violet">
                  {design.typography[field]}px
                </span>
              </div>
              <Slider
                min={min}
                max={max}
                step={step}
                value={[design.typography[field]]}
                onValueChange={(val) =>
                  updateDesign("typography", field, val[0])
                }
              />
            </div>
          ))}
        </div>

        {/* Sliders espacement */}
        <div className="space-y-5 pt-4 border-t border-dashed border-line">
          {(
            [
              {
                field: "sectionGap",
                label: "Espacement entre les sections",
                min: 10,
                max: 40,
                step: 2,
              },
              {
                field: "itemGap",
                label: "Espacement entre les éléments",
                min: 4,
                max: 24,
                step: 2,
              },
            ] as const
          ).map(({ field, label, min, max, step }) => (
            <div key={field} className="space-y-2">
              <div className="flex justify-between">
                <Label className="text-xs text-ink-soft">{label}</Label>
                <span className="text-xs text-violet">
                  {design.spacing[field]}px
                </span>
              </div>
              <Slider
                min={min}
                max={max}
                step={step}
                value={[design.spacing[field]]}
                onValueChange={(val) => updateDesign("spacing", field, val[0])}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── MISE EN PAGE ─────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-line pb-2">
          <LayoutTemplate className="w-4 h-4 text-violet" />
          <h3 className="text-sm font-semibold text-ink">Mise en page</h3>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex items-start gap-3">
          <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[11px] font-bold text-blue-900 mb-1">
              Template Marketing Spécialisé
            </h4>
            <ul className="text-[10px] text-blue-800 space-y-1 list-disc pl-3">
              <li>Design asymétrique avec colonne colorée pour se démarquer</li>
              <li>
                Répartition optimisée : profil + compétences d&apos;un côté,
                expériences de l&apos;autre
              </li>
              <li>Couleurs entièrement personnalisables</li>
              <li>
                Compétences avec barres, points ou étoiles selon vos préférences
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-5 pt-2">
          {/* Ratio colonne gauche */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-xs text-ink-soft">
                Largeur Colonne Gauche (%)
              </Label>
              <span className="text-xs text-violet">
                {design.layout.leftColWidth}%
              </span>
            </div>
            <Slider
              min={25}
              max={50}
              step={1}
              value={[design.layout.leftColWidth]}
              onValueChange={(val) =>
                updateDesign("layout", "leftColWidth", val[0])
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Style des compétences */}
            <div className="space-y-1.5">
              <Label className="text-xs text-ink-soft">
                Style des compétences
              </Label>
              <select
                value={design.layout.skillsStyle}
                onChange={(e) =>
                  updateDesign(
                    "layout",
                    "skillsStyle",
                    e.target.value as Design["layout"]["skillsStyle"],
                  )
                }
                className={selectClass}
              >
                <option value="barres">Barres de progression</option>
                <option value="points">Points (Cercles)</option>
                <option value="etoiles">Étoiles</option>
              </select>
            </div>

            {/* Afficher la photo */}
            <div className="space-y-1.5">
              <Label className="text-xs text-ink-soft">Photo de profil</Label>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="show-photo"
                  checked={design.layout.showPhoto}
                  onChange={(e) =>
                    updateDesign("layout", "showPhoto", e.target.checked)
                  }
                  className="w-4 h-4 text-violet rounded border-gray-300 focus:ring-violet"
                />
                <label
                  htmlFor="show-photo"
                  className="text-xs text-ink-soft cursor-pointer"
                >
                  Afficher sur le CV
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
