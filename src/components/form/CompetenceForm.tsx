// src/components/form/CompetenceForm.tsx
"use client";

import { useState } from "react";
import { useCvStore } from "../../store/useCvStore";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";
import { Plus, Trash2, Lightbulb, Check, X, Globe } from "lucide-react";

// Le dictionnaire de suggestions (adapté de ton code vanilla)
const SUGGESTIONS_PAR_DOMAINE: Record<string, string[]> = {
  "Vente & Commerce": [
    "Service client",
    "Vente directe",
    "Merchandising",
    "Gestion de caisse",
    "Négociation",
    "Fidélisation client",
    "Réassort de rayon",
    "Gestion des litiges",
  ],
  "Accueil & Hôtellerie": [
    "Accueil client",
    "Réservation",
    "Gestion des plannings",
    "Gestion des réclamations",
    "Téléphonie",
    "Organisation",
  ],
  Administration: [
    "Pack Office",
    "Excel avancé",
    "Word",
    "Rédaction administrative",
    "Archivage",
    "Saisie de données",
    "Accueil téléphonique",
  ],
  "Logistique & Stock": [
    "Gestion de stock",
    "Inventaire",
    "Manutention",
    "Réception marchandises",
    "Préparation commandes",
    "Traçabilité",
  ],
  Sécurité: [
    "Surveillance",
    "Contrôle des flux",
    "Secourisme (PSC1)",
    "Gestion des conflits",
    "Rondes de sécurité",
    "Prévention incendie",
  ],
};

const NIVEAUX_LANGUES = [
  "Débutant",
  "Élémentaire",
  "Intermédiaire",
  "Avancé",
  "Courant",
  "Bilingue",
];

const TOP_LANGUAGES = [
  "Anglais",
  "Français",
  "Mandarin",
  "Hindi",
  "Espagnol",
  "Arabe",
  "Allemand",
  "Portugais",
  "Russe",
  "Italien",
];

export default function CompetenceForm() {
  const { cvData, addArrayItem, updateArrayItem, removeArrayItem } =
    useCvStore();

  // État pour savoir quel domaine de suggestion est actuellement ouvert
  const [activeDomain, setActiveDomain] = useState<string | null>(null);

  const handleAddCompetence = () => {
    addArrayItem("competences", { nom: "", niveau: 70 }); // 70% par défaut
  };

  const handleAddLangue = () => {
    addArrayItem("langues", { nom: "", niveau: "Intermédiaire" });
  };

  const addSuggestion = (nom: string) => {
    const isAlreadyAdded = cvData.competences.some(
      (c) => c.nom.toLowerCase() === nom.toLowerCase(),
    );
    if (!isAlreadyAdded) addArrayItem("competences", { nom, niveau: 70 });
  };

  const addLanguageSuggestion = (nom: string) => {
    const isAlreadyAdded = cvData.langues.some(
      (l) => l.nom.toLowerCase() === nom.toLowerCase(),
    );
    if (!isAlreadyAdded)
      addArrayItem("langues", { nom, niveau: "Intermédiaire" });
  };

  const selectClass =
    "flex h-9 w-full items-center justify-between rounded-md border border-line bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-violet";

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-base font-semibold text-ink">
          Compétences & Langues
        </h2>
        <p className="text-xs text-ink-soft mt-0.5">
          Savoir-faire, savoir-être et langues maîtrisées.
        </p>
      </div>

      {/* --- BLOC SUGGESTIONS --- */}
      <div className="p-4 border border-dashed border-line rounded-xl bg-surface/50">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-semibold text-ink">
            Suggestions par domaine
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {Object.keys(SUGGESTIONS_PAR_DOMAINE).map((domaine) => (
            <button
              key={domaine}
              onClick={() =>
                setActiveDomain(activeDomain === domaine ? null : domaine)
              }
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                activeDomain === domaine
                  ? "bg-accent border-violet/40 text-emerald-800"
                  : "bg-paper border-line text-ink-soft hover:border-emerald-300 hover:text-violet"
              }`}
            >
              {domaine}
            </button>
          ))}
        </div>

        {/* Boîte de détails du domaine actif */}
        {activeDomain && (
          <div className="p-3 bg-paper border border-accent rounded-lg shadow-sm animate-in slide-in-from-top-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-emerald-800">
                {activeDomain}
              </span>
              <button
                onClick={() => setActiveDomain(null)}
                className="text-muted-warm hover:text-ink"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS_PAR_DOMAINE[activeDomain].map((item, idx) => {
                const isAdded = cvData.competences.some(
                  (c) => c.nom.toLowerCase() === item.toLowerCase(),
                );
                return (
                  <button
                    key={idx}
                    onClick={() => addSuggestion(item)}
                    disabled={isAdded}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                      isAdded
                        ? "bg-line text-muted-warm cursor-not-allowed border border-transparent"
                        : "bg-paper border border-line text-ink hover:border-violet hover:text-violet hover:bg-accent"
                    }`}
                  >
                    {isAdded && <Check className="w-3 h-3 text-violet" />}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* --- COMPÉTENCES --- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            Vos Compétences
          </Label>
          <Button
            onClick={handleAddCompetence}
            variant="outline"
            size="sm"
            className="h-7 text-[11px] px-2 flex items-center gap-1 border-violet/40 text-violet hover:bg-accent"
          >
            <Plus className="w-3 h-3" /> Ajouter
          </Button>
        </div>

        <div className="space-y-3">
          {cvData.competences.map((comp) => (
            <div
              key={comp.id}
              className="flex items-center gap-3 bg-paper p-2 border border-line rounded-lg shadow-sm hover:border-violet/40 transition-colors"
            >
              <Input
                placeholder="ex: Gestion de caisse"
                value={comp.nom}
                onChange={(e) =>
                  updateArrayItem("competences", comp.id, "nom", e.target.value)
                }
                className="flex-1 h-8 text-sm border-none shadow-none focus-visible:ring-0 px-2"
              />

              {/* Le Slider (Curseur) */}
              <div className="w-32 flex items-center gap-2">
                <Slider
                  value={[comp.niveau]}
                  max={100}
                  step={5}
                  onValueChange={(val) =>
                    updateArrayItem("competences", comp.id, "niveau", val[0])
                  }
                  className="w-full"
                />
              </div>
              <span className="w-9 text-right text-xs font-medium text-violet">
                {comp.niveau}%
              </span>

              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-warm hover:text-red-600 hover:bg-red-50 shrink-0"
                onClick={() => removeArrayItem("competences", comp.id)}
                disabled={cvData.competences.length <= 1}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-line" />

      {/* --- LANGUES (SUGGESTIONS + INPUTS) --- */}
      <div className="space-y-5 pt-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            Langues parlées
          </Label>
          <Button
            onClick={handleAddLangue}
            variant="outline"
            size="sm"
            className="h-7 text-[11px] px-2 flex items-center gap-1 border-blue-200 text-blue-700 hover:bg-blue-50"
          >
            <Plus className="w-3 h-3" /> Ajouter
          </Button>
        </div>

        {/* Suggestions Top 10 Langues */}
        <div className="bg-paper border border-line rounded-lg p-3.5 shadow-sm">
          <div className="flex items-center gap-1.5 mb-3">
            <Globe className="w-4 h-4 text-blue-500" />
            <span className="text-[11px] font-semibold text-ink uppercase tracking-wide">
              Ajout rapide : Top 10 mondial
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TOP_LANGUAGES.map((lang) => {
              const isAdded = cvData.langues.some(
                (l) => l.nom.toLowerCase() === lang.toLowerCase(),
              );
              return (
                <button
                  key={lang}
                  onClick={() => addLanguageSuggestion(lang)}
                  disabled={isAdded}
                  className={`px-3 py-1.5 rounded-md border text-[11px] font-medium transition-all duration-200 ${
                    isAdded
                      ? "bg-line text-muted-warm border-transparent cursor-not-allowed"
                      : "bg-paper border-line text-ink hover:border-blue-400 hover:text-blue-700 hover:shadow-sm"
                  }`}
                >
                  {isAdded && (
                    <Check className="inline-block w-3 h-3 mr-1 text-blue-500" />
                  )}
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inputs manuels */}
        <div className="space-y-3">
          {cvData.langues.map((langue) => (
            <div key={langue.id} className="flex items-center gap-3 group">
              {/* Input du Nom de la langue */}
              <div className="relative flex-1">
                <Input
                  placeholder="Ex: Japonais, Basaa..."
                  value={langue.nom}
                  onChange={(e) =>
                    updateArrayItem("langues", langue.id, "nom", e.target.value)
                  }
                  className="w-full h-10 shadow-sm focus-visible:ring-blue-500/20 focus-visible:border-blue-500 transition-colors"
                />
              </div>

              {/* Select du niveau (Taille fixe pour ne pas écraser l'input) */}
              <div className="relative w-[150px] shrink-0">
                <select
                  value={langue.niveau}
                  onChange={(e) =>
                    updateArrayItem(
                      "langues",
                      langue.id,
                      "niveau",
                      e.target.value,
                    )
                  }
                  className="w-full h-10 appearance-none rounded-md border border-line bg-paper px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors cursor-pointer"
                >
                  {NIVEAUX_LANGUES.map((niv) => (
                    <option key={niv} value={niv}>
                      {niv}
                    </option>
                  ))}
                </select>
                {/* Petite flèche personnalisée pour remplacer celle par défaut */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-ink-soft">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {/* Bouton supprimer */}
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-muted-warm hover:text-red-600 hover:bg-red-50 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
                onClick={() => removeArrayItem("langues", langue.id)}
                disabled={cvData.langues.length <= 1}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
