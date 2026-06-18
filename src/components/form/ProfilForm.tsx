// src/components/form/ProfilForm.tsx
"use client";

import { useCvStore } from "../../store/useCvStore";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Lightbulb } from "lucide-react";

// Quelques suggestions pour la grande distribution (Santa Lucia)
const POSTES_SUGGERES = [
  "Vendeur / Vendeuse",
  "Caissier / Caissière",
  "Hôtesse d'accueil",
  "Rayonniste / Employé(e) de rayon",
  "Superviseur de caisse",
  "Agent de sécurité",
  "Gestionnaire de stock",
];

export default function ProfilForm() {
  const { cvData, updateField } = useCvStore();

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-base font-semibold text-ink">
          Profil professionnel
        </h2>
        <p className="text-xs text-ink-soft mt-0.5">
          Votre accroche pour faire la différence chez Santa Lucia.
        </p>
      </div>

      <div className="space-y-4">
        {/* Poste visé */}
        <div className="space-y-1.5">
          <Label htmlFor="posteVise">Poste visé</Label>
          <Input
            id="posteVise"
            placeholder="ex: Caissière polyvalente"
            value={cvData.posteVise}
            onChange={(e) => updateField("posteVise", e.target.value)}
            list="postes-suggestions"
          />
          {/* Datalist permet d'avoir des suggestions natives tout en laissant l'utilisateur écrire ce qu'il veut */}
          <datalist id="postes-suggestions">
            {POSTES_SUGGERES.map((poste, idx) => (
              <option key={idx} value={poste} />
            ))}
          </datalist>
        </div>

        {/* Objectif / Accroche */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-end">
            <Label htmlFor="objectif">Résumé professionnel (Objectif)</Label>
          </div>
          <Textarea
            id="objectif"
            placeholder="Dynamique et orientée client, je souhaite mettre mes compétences au service de la clientèle de Santa Lucia..."
            value={cvData.objectif}
            onChange={(e) => updateField("objectif", e.target.value)}
            className="min-h-[120px] resize-y"
          />
          <div className="bg-amber-50 border border-amber-200 rounded-md p-3 flex gap-2 mt-2">
            <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-700 leading-relaxed">
              <strong>Conseil :</strong> Fais court (3 à 4 lignes maximum).
              Parle de ton dynamisme, de ton sens du service client et de ton
              envie de montrer ton engagement.
            </p>
          </div>
        </div>

        {/* Loisirs */}
        <div className="space-y-1.5">
          <Label htmlFor="loisirs">Centres d&apos;intérêt (Loisirs)</Label>
          <Textarea
            id="loisirs"
            placeholder="Lecture, sport, bénévolat, voyage..."
            value={cvData.loisirs}
            onChange={(e) => updateField("loisirs", e.target.value)}
            className="min-h-[60px] resize-none"
          />
        </div>
      </div>
    </div>
  );
}
