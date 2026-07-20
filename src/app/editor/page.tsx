// src/app/editor/page.tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "../../components/layout/Header";
import { useCvStore } from "../../store/useCvStore";
import FormController from "../../components/form/FormController";
import TemplateSelector from "../../components/templates/TemplateSelector";
import CreatifTemplate from "../../components/templates/CreatifTemplate";
import ModerneTemplate from "../../components/templates/ModerneTemplate";
import ClassiqueTemplate from "../../components/templates/ClassiqueTemplate";
import ElegantTemplate from "../../components/templates/ElegantTemplate";
import AvantGardeTemplate from "../../components/templates/AvantGardeTemplate";
import NoirTemplate from "../../components/templates/NoirTemplate";
import {
  DevTemplate,
  PatissierTemplate,
  DemandeurTemplate,
} from "../../components/templates/AtsTemplates";
import SepiaTemplate from "../../components/templates/SepiaTemplate";
import EditorialTemplate from "../../components/templates/EditorialTemplate";
import SodaTemplate from "../../components/templates/SodaTemplate";
import { TEMPLATE_META } from "../../lib/templates";

export default function EditorPage() {
  const { cvData } = useCvStore();
  const current = TEMPLATE_META.find((t) => t.id === cvData.template);

  return (
    <div className="min-h-screen bg-canvas font-sans text-ink">
      <Header />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-8">
        <section className="print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-warm hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Changer de modèle
          </Link>
          <div className="mt-3">
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-ink">
              Création du CV
            </h1>
            <p className="text-sm text-ink-soft mt-1.5">
              Modèle{" "}
              <span className="font-semibold text-ink">{current?.name}</span>.
              Remplissez vos informations, l&apos;aperçu se met à jour en temps
              réel.
            </p>
          </div>
        </section>

        <section className="print:hidden">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="w-full lg:w-[480px] xl:w-[500px] flex-shrink-0 flex flex-col gap-6">
              <FormController />
              <TemplateSelector />
            </div>

            <div className="hidden lg:block flex-1 min-w-0 sticky top-[4.5rem]">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint"></span>
                  </span>
                  <span className="text-xs font-semibold text-ink-soft uppercase tracking-wider">
                    Aperçu en direct
                  </span>
                </div>
                <span className="text-[11px] font-medium text-ink-soft bg-surface px-2.5 py-1 rounded-md border border-line tabular-nums">
                  Format A4 (210x297mm)
                </span>
              </div>

              <div className="overflow-y-auto overflow-hidden bg-surface border border-line rounded-2xl flex items-start justify-center p-4 h-[calc(100vh-8rem)] shadow-inner">
                <div className="transform scale-[0.55] xl:scale-[0.7] 2xl:scale-[0.8] origin-top transition-transform duration-300 shadow-2xl">
                  <div
                    id="cv-document"
                    className="bg-white overflow-hidden relative"
                    style={{ width: "794px", minHeight: "1123px" }}
                  >
                    {cvData.template === "creatif" && (
                      <CreatifTemplate cvData={cvData} />
                    )}
                    {cvData.template === "moderne" && (
                      <ModerneTemplate cvData={cvData} />
                    )}
                    {cvData.template === "classique" && (
                      <ClassiqueTemplate cvData={cvData} />
                    )}
                    {cvData.template === "elegant" && (
                      <ElegantTemplate cvData={cvData} />
                    )}
                    {cvData.template === "avantgarde" && (
                      <AvantGardeTemplate cvData={cvData} />
                    )}
                    {cvData.template === "noir" && (
                      <NoirTemplate cvData={cvData} />
                    )}
                    {cvData.template === "dev" && (
                      <DevTemplate cvData={cvData} />
                    )}
                    {cvData.template === "patissier" && (
                      <PatissierTemplate cvData={cvData} />
                    )}
                    {cvData.template === "demandeur" && (
                      <DemandeurTemplate cvData={cvData} />
                    )}
                    {cvData.template === "sepia" && (
                      <SepiaTemplate cvData={cvData} />
                    )}
                    {cvData.template === "editorial" && (
                      <EditorialTemplate cvData={cvData} />
                    )}
                    {cvData.template === "soda" && (
                      <SodaTemplate cvData={cvData} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
