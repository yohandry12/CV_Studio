// src/components/templates/TemplateSelector.tsx
"use client";

import { useCvStore } from "../../store/useCvStore";
import {
  TEMPLATE_DESIGNS,
  TEMPLATE_META,
  type TemplateId,
} from "../../lib/templates";

export default function TemplateSelector() {
  const { cvData, updateField } = useCvStore();

  const handleTemplateChange = (templateId: TemplateId) => {
    updateField("template", templateId);
    if (TEMPLATE_DESIGNS[templateId]) {
      updateField("design", TEMPLATE_DESIGNS[templateId]);
    }
  };

  return (
    <div className="w-full bg-white border border-zinc-200 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-zinc-900">Apparence du CV</h2>
          <p className="text-xs text-zinc-500">
            Changez de modèle à tout moment
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {TEMPLATE_META.map((tmpl) => {
          const active = cvData.template === tmpl.id;
          return (
            <button
              key={tmpl.id}
              onClick={() => handleTemplateChange(tmpl.id)}
              aria-pressed={active}
              className={`flex flex-col items-start p-3 rounded-lg border text-left transition-all ${
                active
                  ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500"
                  : "border-zinc-200 bg-white hover:border-emerald-200 hover:bg-zinc-50"
              }`}
            >
              <span
                className={`text-xs font-bold ${
                  active ? "text-emerald-700" : "text-zinc-700"
                }`}
              >
                {tmpl.name}
              </span>
              <span className="text-[10px] text-zinc-500 mt-0.5 leading-tight">
                {tmpl.tagline}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
