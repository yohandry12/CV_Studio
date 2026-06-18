// src/components/form/FormController.tsx
"use client";

import { useState } from "react";
import Stepper from "./Stepper";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import PersoForm from "./PersoForm";
import ProfilForm from "./ProfilForm";
import ExperienceForm from "./ExperienceForm";
import FormationForm from "./FormationForm";
import CompetenceForm from "./CompetenceForm";
import ReferencesForm from "./ReferencesForm";
import PersonnalisationForm from "./PersonnalisationForm";

// Plus tard, nous remplacerons ces "div" par nos vrais composants (PersoForm, ProfilForm, etc.)
const renderActiveForm = (step: number) => {
  switch (step) {
    case 0:
      return <PersoForm />;
    case 1:
      return <ProfilForm />;
    case 2:
      return <ExperienceForm />;
    case 3:
      return <FormationForm />;
    case 4:
      return <CompetenceForm />;
    case 5:
      return <ReferencesForm />;
    case 6:
      return <PersonnalisationForm />;
    default:
      return null;
  }
};

export default function FormController() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 7;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="flex flex-col space-y-4 h-full">
      {/* 1. Le Stepper (Navigation) */}
      <div className="bg-paper border border-line rounded-2xl p-3 shadow-[0_10px_30px_-22px_rgba(25,9,34,0.4)]">
        <Stepper currentStep={currentStep} setCurrentStep={setCurrentStep} />
      </div>

      {/* 2. La zone du formulaire actif */}
      <div className="bg-paper border border-line rounded-2xl shadow-[0_10px_30px_-22px_rgba(25,9,34,0.4)] flex flex-col flex-1 min-h-[450px] overflow-hidden">
        {/* Contenu dynamique */}
        <div className="flex-1 overflow-y-auto">
          {renderActiveForm(currentStep)}
        </div>

        {/* Barre d'action (Boutons Précédent / Suivant) */}
        <div className="border-t border-line p-4 flex items-center justify-between bg-surface/60">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="flex items-center gap-2 border-line text-ink-soft hover:bg-surface disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4" /> Précédent
          </Button>

          <span className="text-xs font-medium text-muted-warm tabular-nums">
            Étape {currentStep + 1} / {totalSteps}
          </span>

          <Button
            variant="default"
            size="sm"
            onClick={handleNext}
            className="flex items-center gap-2"
          >
            {currentStep === totalSteps - 1 ? (
              <>
                Terminer <CheckCircle2 className="w-4 h-4" />
              </>
            ) : (
              <>
                Suivant <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
