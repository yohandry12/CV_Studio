// src/components/form/ReferencesForm.tsx
"use client";

import { useCvStore } from "../../store/useCvStore";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Plus, Trash2 } from "lucide-react";

export default function ReferencesForm() {
  const { cvData, addArrayItem, updateArrayItem, removeArrayItem } =
    useCvStore();

  const handleAddReference = () => {
    addArrayItem("references", {
      nom: "",
      poste: "",
      entreprise: "",
      telephone: "",
      email: "",
    });
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-300">
      {/* --- EN-TÊTE --- */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Références professionnelles
          </h2>
          <p className="text-xs text-ink-soft mt-0.5">
            Personnes pouvant attester de vos qualités et de votre parcours.
          </p>
        </div>
        <Button
          onClick={handleAddReference}
          variant="outline"
          size="sm"
          className="h-8 text-xs px-3 flex items-center gap-1.5 border-violet/40 text-violet hover:bg-accent"
        >
          <Plus className="w-3.5 h-3.5" /> Ajouter
        </Button>
      </div>

      {/* --- LISTE DES RÉFÉRENCES --- */}
      <div className="space-y-6">
        {cvData.references.map((ref, index) => (
          <div
            key={ref.id || index}
            className="relative bg-paper p-5 border border-line rounded-xl shadow-sm hover:border-violet/40 transition-colors group"
          >
            {/* Bouton de suppression positionné en haut à droite */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 h-8 w-8 text-muted-warm hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => removeArrayItem("references", ref.id)}
              disabled={cvData.references.length <= 1}
              title="Supprimer cette référence"
            >
              <Trash2 className="w-4 h-4" />
            </Button>

            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-warm">
                Référence {index + 1}
              </span>
            </div>

            <div className="space-y-4">
              {/* Ligne 1 : Nom et Poste */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-ink-soft">Nom complet</Label>
                  <Input
                    placeholder="ex: M. Jean Dupont"
                    value={ref.nom}
                    onChange={(e) =>
                      updateArrayItem(
                        "references",
                        ref.id,
                        "nom",
                        e.target.value,
                      )
                    }
                    className="text-sm focus-visible:ring-violet"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-ink-soft">Poste</Label>
                  <Input
                    placeholder="ex: Directeur Commercial"
                    value={ref.poste}
                    onChange={(e) =>
                      updateArrayItem(
                        "references",
                        ref.id,
                        "poste",
                        e.target.value,
                      )
                    }
                    className="text-sm focus-visible:ring-violet"
                  />
                </div>
              </div>

              {/* Ligne 2 : Entreprise, Téléphone, Email */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-ink-soft">Entreprise</Label>
                  <Input
                    placeholder="ex: Santa Lucia"
                    value={ref.entreprise}
                    onChange={(e) =>
                      updateArrayItem(
                        "references",
                        ref.id,
                        "entreprise",
                        e.target.value,
                      )
                    }
                    className="text-sm focus-visible:ring-violet"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-ink-soft">Téléphone</Label>
                  <Input
                    placeholder="ex: 690 00 00 00"
                    value={ref.telephone}
                    onChange={(e) =>
                      updateArrayItem(
                        "references",
                        ref.id,
                        "telephone",
                        e.target.value,
                      )
                    }
                    className="text-sm focus-visible:ring-violet"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-ink-soft">
                    Email{" "}
                    <span className="font-normal text-muted-warm">
                      (Optionnel)
                    </span>
                  </Label>
                  <Input
                    type="email"
                    placeholder="jean.dupont@email.com"
                    value={ref.email}
                    onChange={(e) =>
                      updateArrayItem(
                        "references",
                        ref.id,
                        "email",
                        e.target.value,
                      )
                    }
                    className="text-sm focus-visible:ring-violet"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
