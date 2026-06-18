// src/components/form/FormationForm.tsx
"use client";

import { useCvStore } from "../../store/useCvStore";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Plus, Trash2 } from "lucide-react";

export default function FormationForm() {
  const { cvData, addArrayItem, updateArrayItem, removeArrayItem } =
    useCvStore();

  const handleAdd = () => {
    addArrayItem("formations", {
      diplome: "",
      etablissement: "",
      lieu: "",
      dateDebut: "",
      dateFin: "",
      description: "",
    });
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Formation & Diplômes
          </h2>
          <p className="text-xs text-ink-soft mt-0.5">
            Votre parcours académique et vos certifications.
          </p>
        </div>

        <Button
          onClick={handleAdd}
          variant="outline"
          size="sm"
          className="h-8 text-xs flex items-center gap-1.5 border-violet/40 text-violet hover:bg-accent"
        >
          <Plus className="w-3.5 h-3.5" /> Ajouter
        </Button>
      </div>

      <div className="space-y-6">
        {cvData.formations.map((form, index) => (
          <div
            key={form.id}
            className="p-5 border border-line rounded-xl bg-surface/50 space-y-4 relative group transition-all hover:border-line hover:shadow-sm"
          >
            {/* En-tête */}
            <div className="flex justify-between items-center border-b border-line pb-2">
              <span className="text-[11px] font-bold text-muted-warm uppercase tracking-wider">
                Formation {index + 1}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-red-400 hover:text-red-600 hover:bg-red-50"
                onClick={() => removeArrayItem("formations", form.id)}
                disabled={cvData.formations.length <= 1}
                title="Supprimer cette formation"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Champs Diplôme et Établissement */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Diplôme / Niveau</Label>
                <Input
                  placeholder="ex: Baccalauréat G2, BTS Action Commerciale"
                  value={form.diplome}
                  onChange={(e) =>
                    updateArrayItem(
                      "formations",
                      form.id,
                      "diplome",
                      e.target.value,
                    )
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Établissement</Label>
                <Input
                  placeholder="ex: Lycée de New Bell"
                  value={form.etablissement}
                  onChange={(e) =>
                    updateArrayItem(
                      "formations",
                      form.id,
                      "etablissement",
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
                  placeholder="ex: Douala"
                  value={form.lieu}
                  onChange={(e) =>
                    updateArrayItem(
                      "formations",
                      form.id,
                      "lieu",
                      e.target.value,
                    )
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Date d&apos;obtention</Label>
                <Input
                  type="month"
                  value={form.dateDebut}
                  onChange={(e) =>
                    updateArrayItem(
                      "formations",
                      form.id,
                      "dateDebut",
                      e.target.value,
                    )
                  }
                />
              </div>
              {/* <div className="space-y-1.5">
                <Label>Date de fin</Label>
                <Input
                  type="month"
                  value={form.dateFin}
                  onChange={(e) =>
                    updateArrayItem(
                      "formations",
                      form.id,
                      "dateFin",
                      e.target.value,
                    )
                  }
                />
              </div> */}
            </div>

            {/* Description (Détails) */}
            <div className="space-y-1.5 pt-2">
              <Label>Détails supplémentaires (Optionnel)</Label>
              <Textarea
                placeholder="Mention Assez Bien, Spécialisation en gestion de caisse..."
                value={form.description}
                onChange={(e) =>
                  updateArrayItem(
                    "formations",
                    form.id,
                    "description",
                    e.target.value,
                  )
                }
                className="min-h-[60px]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
