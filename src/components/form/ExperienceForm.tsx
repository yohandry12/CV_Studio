// src/components/form/ExperienceForm.tsx
"use client";

import { useState } from "react";
import { useCvStore } from "../../store/useCvStore";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Plus, Trash2, Sparkles, Loader2 } from "lucide-react";
import {
  callAiRefined,
  improveBulletsPrompt,
  AI_PROVIDERS,
  type AiProvider,
} from "../../lib/ai/aiClient";

export default function ExperienceForm() {
  const { cvData, addArrayItem, updateArrayItem, removeArrayItem } =
    useCvStore();

  const [aiProvider, setAiProvider] = useState<AiProvider>("ollama");
  // id de l'expérience en cours de réécriture (null = aucune)
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const improve = async (id: string, poste: string, description: string) => {
    if (!description.trim()) {
      setAiError("Écris d'abord quelques tâches à reformuler.");
      return;
    }
    setAiError(null);
    setAiBusy(id);
    try {
      const { system, prompt } = improveBulletsPrompt(poste, description);
      const text = await callAiRefined({ provider: aiProvider, system, prompt });
      updateArrayItem("experiences", id, "description", text.trim());
    } catch (e) {
      setAiError(e instanceof Error ? e.message : "Erreur IA.");
    } finally {
      setAiBusy(null);
    }
  };

  // Fonction pour ajouter une expérience vide
  const handleAdd = () => {
    addArrayItem("experiences", {
      poste: "",
      entreprise: "",
      lieu: "",
      dateDebut: "",
      dateFin: "",
      description: "",
      actuel: false,
    });
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Expériences professionnelles
          </h2>
          <p className="text-xs text-ink-soft mt-0.5">
            Détaillez chaque poste occupé (du plus récent au plus ancien).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={aiProvider}
            onChange={(e) => setAiProvider(e.target.value as AiProvider)}
            title="Moteur IA pour la réécriture"
            className="h-8 rounded-md border border-line bg-paper px-2 text-xs text-ink-soft focus:outline-none focus:ring-2 focus:ring-violet/30"
          >
            {AI_PROVIDERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <Button
            onClick={handleAdd}
            variant="outline"
            size="sm"
            className="h-8 text-xs flex items-center gap-1.5 border-violet/40 text-violet hover:bg-accent"
          >
            <Plus className="w-3.5 h-3.5" /> Ajouter
          </Button>
        </div>
      </div>

      {aiError && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {aiError}
        </p>
      )}

      <div className="space-y-6">
        {cvData.experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="p-5 border border-line rounded-xl bg-surface/50 space-y-4 relative group transition-all hover:border-line hover:shadow-sm"
          >
            {/* En-tête de la carte (Titre + Bouton Supprimer) */}
            <div className="flex justify-between items-center border-b border-line pb-2">
              <span className="text-[11px] font-bold text-muted-warm uppercase tracking-wider">
                Expérience {index + 1}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-red-400 hover:text-red-600 hover:bg-red-50"
                onClick={() => removeArrayItem("experiences", exp.id)}
                disabled={cvData.experiences.length <= 1} // Empêche de supprimer la toute dernière ligne
                title="Supprimer cette expérience"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Champs Poste et Entreprise */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Poste occupé</Label>
                <Input
                  placeholder="ex: Caissière"
                  value={exp.poste}
                  onChange={(e) =>
                    updateArrayItem(
                      "experiences",
                      exp.id,
                      "poste",
                      e.target.value,
                    )
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Entreprise / Employeur</Label>
                <Input
                  placeholder="ex: Santa Lucia"
                  value={exp.entreprise}
                  onChange={(e) =>
                    updateArrayItem(
                      "experiences",
                      exp.id,
                      "entreprise",
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>

            {/* Champs Lieu et Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label>Lieu (Ville)</Label>
                <Input
                  placeholder="ex: Yaoundé"
                  value={exp.lieu}
                  onChange={(e) =>
                    updateArrayItem(
                      "experiences",
                      exp.id,
                      "lieu",
                      e.target.value,
                    )
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Date de début</Label>
                {/* On utilise type="month" car le jour exact importe peu dans un CV */}
                <Input
                  type="month"
                  value={exp.dateDebut}
                  onChange={(e) =>
                    updateArrayItem(
                      "experiences",
                      exp.id,
                      "dateDebut",
                      e.target.value,
                    )
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Date de fin</Label>
                <Input
                  type="month"
                  value={exp.dateFin}
                  onChange={(e) =>
                    updateArrayItem(
                      "experiences",
                      exp.id,
                      "dateFin",
                      e.target.value,
                    )
                  }
                  disabled={exp.actuel} // Désactivé si "Poste actuel" est coché
                />
              </div>
            </div>

            {/* Checkbox Poste actuel */}
            <div className="flex items-center gap-2 mt-1">
              <input
                type="checkbox"
                id={`actuel-${exp.id}`}
                checked={exp.actuel}
                onChange={(e) => {
                  updateArrayItem(
                    "experiences",
                    exp.id,
                    "actuel",
                    e.target.checked,
                  );
                  // Si on coche, on vide automatiquement la date de fin
                  if (e.target.checked)
                    updateArrayItem("experiences", exp.id, "dateFin", "");
                }}
                className="w-4 h-4 text-violet rounded border-line accent-violet cursor-pointer"
              />
              <Label
                htmlFor={`actuel-${exp.id}`}
                className="cursor-pointer font-normal text-ink-soft"
              >
                J&apos;occupe actuellement ce poste
              </Label>
            </div>

            {/* Description */}
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between">
                <Label>Tâches principales accomplies</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => improve(exp.id, exp.poste, exp.description)}
                  disabled={aiBusy === exp.id}
                  className="h-7 text-xs flex items-center gap-1.5 text-violet hover:bg-accent disabled:opacity-60"
                  title="Reformuler en puces percutantes avec l'IA"
                >
                  {aiBusy === exp.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  Améliorer
                </Button>
              </div>
              <Textarea
                placeholder="- Accueil et conseil des clients&#10;- Gestion de la caisse et encaissement&#10;- Réassort des rayons et inventaire"
                value={exp.description}
                onChange={(e) =>
                  updateArrayItem(
                    "experiences",
                    exp.id,
                    "description",
                    e.target.value,
                  )
                }
                className="min-h-[100px]"
              />
              <p className="text-[10px] text-muted-warm">
                Utilisez des tirets (-) pour lister vos tâches.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
