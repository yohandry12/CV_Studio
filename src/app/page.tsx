// src/app/page.tsx — Librairie : point d'entrée du site.
"use client";

import { useRouter } from "next/navigation";
import { useCvStore } from "../store/useCvStore";
import {
  TEMPLATE_META,
  TEMPLATE_DESIGNS,
  type TemplateId,
} from "../lib/templates";
import TemplateCard from "../components/library/TemplateCard";

export default function LibraryPage() {
  const router = useRouter();
  const { cvData, updateField } = useCvStore();

  const choose = (id: TemplateId) => {
    updateField("template", id);
    updateField("design", TEMPLATE_DESIGNS[id]);
    router.push("/editor");
  };

  const [featured, ...rest] = TEMPLATE_META;
  // Largeurs alternées → grille volontairement asymétrique (pas de grille uniforme).
  const spans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line/70">
        <div className="mx-auto max-w-[1200px] px-5 py-5 flex items-center justify-between">
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em]">
            CV&nbsp;Studio
          </span>
          <span className="text-sm text-muted-warm">
            Format A4 · export PDF
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 pb-24">
        {/* Intro */}
        <section className="pt-16 pb-12 md:pt-24 md:pb-16 max-w-[40rem] animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1
            className="font-[family-name:var(--font-display)] font-semibold tracking-[-0.03em] leading-[0.98] text-balance"
            style={{ fontSize: "clamp(2.75rem, 6vw, 4rem)" }}
          >
            Choisissez votre modèle
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft max-w-[52ch] text-pretty">
            Parcourez la librairie, ouvrez celui qui vous ressemble. Vous
            remplissez vos informations une seule fois, elles se placent
            automatiquement dans le modèle choisi.
          </p>
        </section>

        {/* Vedette */}
        <div
          className="animate-in fade-in slide-in-from-bottom-6 duration-700"
          style={{ animationDelay: "120ms" }}
        >
          <TemplateCard
            meta={featured}
            featured
            selected={cvData.template === featured.id}
            onSelect={choose}
          />
        </div>

        {/* Grille asymétrique */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {rest.map((meta, i) => (
            <div
              key={meta.id}
              className={`${spans[i] ?? "lg:col-span-6"} animate-in fade-in slide-in-from-bottom-6 duration-700`}
              style={{ animationDelay: `${200 + i * 90}ms` }}
            >
              <TemplateCard
                meta={meta}
                selected={cvData.template === meta.id}
                onSelect={choose}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
