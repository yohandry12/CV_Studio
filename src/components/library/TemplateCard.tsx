// src/components/library/TemplateCard.tsx
"use client";

import { Check, ArrowRight } from "lucide-react";
import type { TemplateMeta, TemplateId } from "../../lib/templates";
import { sampleForTemplate } from "../../lib/templates";
import CreatifTemplate from "../templates/CreatifTemplate";
import ModerneTemplate from "../templates/ModerneTemplate";
import ClassiqueTemplate from "../templates/ClassiqueTemplate";
import ElegantTemplate from "../templates/ElegantTemplate";
import AvantGardeTemplate from "../templates/AvantGardeTemplate";
import NoirTemplate from "../templates/NoirTemplate";
import {
  DevTemplate,
  PatissierTemplate,
  DemandeurTemplate,
} from "../templates/AtsTemplates";
import SepiaTemplate from "../templates/SepiaTemplate";
import EditorialTemplate from "../templates/EditorialTemplate";
import SodaTemplate from "../templates/SodaTemplate";

const TEMPLATE_W = 794; // largeur réelle d'un CV (px)

function TemplatePreview({ id }: { id: TemplateId }) {
  const sample = sampleForTemplate(id);
  switch (id) {
    case "creatif":
      return <CreatifTemplate cvData={sample} />;
    case "moderne":
      return <ModerneTemplate cvData={sample} />;
    case "classique":
      return <ClassiqueTemplate cvData={sample} />;
    case "elegant":
      return <ElegantTemplate cvData={sample} />;
    case "avantgarde":
      return <AvantGardeTemplate cvData={sample} />;
    case "noir":
      return <NoirTemplate cvData={sample} />;
    case "dev":
      return <DevTemplate cvData={sample} />;
    case "patissier":
      return <PatissierTemplate cvData={sample} />;
    case "demandeur":
      return <DemandeurTemplate cvData={sample} />;
    case "sepia":
      return <SepiaTemplate cvData={sample} />;
    case "editorial":
      return <EditorialTemplate cvData={sample} />;
    case "soda":
      return <SodaTemplate cvData={sample} />;
  }
}

interface Props {
  meta: TemplateMeta;
  selected: boolean;
  featured?: boolean;
  onSelect: (id: TemplateId) => void;
}

export default function TemplateCard({
  meta,
  selected,
  featured = false,
  onSelect,
}: Props) {
  // Largeur du poster d'aperçu → facteur d'échelle du CV réel.
  const previewW = featured ? 420 : 300;
  const scale = previewW / TEMPLATE_W;
  const previewH = Math.round(1123 * scale);

  const ink = meta.dark ? "#ffffff" : "var(--ink)";
  const inkSoft = meta.dark ? "rgba(255,255,255,0.72)" : "var(--ink-soft)";

  return (
    <article
      className={`group relative flex overflow-hidden rounded-3xl border transition-[transform,box-shadow] duration-500 ease-out ${
        featured ? "flex-col md:flex-row md:items-stretch" : "flex-col"
      } ${
        selected
          ? "border-transparent shadow-[0_24px_70px_-28px_rgba(25,9,34,0.55)] ring-2"
          : "border-line shadow-[0_14px_44px_-30px_rgba(25,9,34,0.45)] hover:-translate-y-1 hover:shadow-[0_28px_70px_-30px_rgba(25,9,34,0.5)]"
      }`}
      style={{
        backgroundColor: meta.surface,
        ...(selected
          ? ({ "--tw-ring-color": meta.accent } as React.CSSProperties)
          : {}),
      }}
    >
      {/* Panneau aperçu */}
      <div
        className={`relative flex shrink-0 items-start justify-center overflow-hidden ${
          featured ? "p-8 md:p-10" : "p-7 pb-0"
        }`}
        style={{
          backgroundImage: `radial-gradient(120% 80% at 50% 0%, ${meta.accent}26, transparent 70%)`,
        }}
      >
        <div
          className="overflow-hidden rounded-xl shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)] ring-1 ring-black/5 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          style={{ width: previewW, height: previewH }}
          aria-hidden="true"
        >
          <div
            style={{
              width: TEMPLATE_W,
              height: 1123,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <TemplatePreview id={meta.id} />
          </div>
        </div>
      </div>

      {/* Panneau info */}
      <div
        className={`flex flex-1 flex-col ${
          featured ? "justify-center p-8 md:p-12" : "p-7"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: meta.accent }}
          />
          <span
            className="text-[0.78rem] font-semibold tracking-wide"
            style={{ color: inkSoft }}
          >
            {meta.tagline}
          </span>
        </div>

        <h3
          className={`mt-3 font-[family-name:var(--font-display)] font-semibold leading-[1.05] tracking-[-0.02em] ${
            featured ? "text-4xl md:text-5xl" : "text-2xl"
          }`}
          style={{ color: ink }}
        >
          {meta.name}
        </h3>

        <p
          className={`mt-3 leading-relaxed ${
            featured ? "text-base max-w-[46ch]" : "text-sm"
          }`}
          style={{ color: inkSoft }}
        >
          {meta.description}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(meta.id)}
            aria-pressed={selected}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={
              {
                backgroundColor: selected ? "#1d1d1c" : meta.accent,
                "--tw-ring-color": meta.accent,
                "--tw-ring-offset-color": meta.surface,
              } as React.CSSProperties
            }
          >
            {selected ? (
              <>
                <Check className="h-4 w-4" /> Sélectionné
              </>
            ) : (
              <>
                Choisir ce modèle
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </>
            )}
          </button>

          {selected && (
            <span
              className="text-xs font-medium"
              style={{ color: inkSoft }}
            >
              vos infos seront mappées ici
            </span>
          )}
        </div>
      </div>

      {/* Coche d'état (ne repose pas uniquement sur la couleur) */}
      {selected && (
        <span
          className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-md"
          style={{ backgroundColor: meta.accent }}
        >
          <Check className="h-4 w-4" />
        </span>
      )}
    </article>
  );
}
