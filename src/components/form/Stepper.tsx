// src/components/form/Stepper.tsx
"use client";

import { Check } from "lucide-react";

interface StepperProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

const STEPS = [
  "Perso",
  "Profil",
  "Expérience",
  "Formation",
  "Compétences",
  "Références",
  "Personnalisation",
];

export default function Stepper({ currentStep, setCurrentStep }: StepperProps) {
  return (
    <div className="flex flex-wrap gap-2 w-full">
      {STEPS.map((label, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;

        return (
          <button
            key={index}
            onClick={() => setCurrentStep(index)}
            aria-current={isActive ? "step" : undefined}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200
              ${
                isActive
                  ? "bg-accent text-accent-foreground ring-1 ring-violet/30"
                  : isDone
                    ? "text-ink hover:bg-surface"
                    : "text-muted-warm hover:bg-surface"
              }
            `}
          >
            <span
              className={`
              flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-semibold flex-shrink-0
              ${
                isActive
                  ? "bg-violet text-white"
                  : isDone
                    ? "bg-accent text-accent-foreground"
                    : "border border-line text-muted-warm"
              }
            `}
            >
              {isDone ? <Check className="w-3 h-3" /> : index + 1}
            </span>
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
