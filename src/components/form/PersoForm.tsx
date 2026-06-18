// src/components/form/PersoForm.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { useCvStore } from "../../store/useCvStore";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Camera, Share2, ChevronDown, ChevronUp } from "lucide-react";
import type { IconType } from "react-icons";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaXTwitter,
  FaGlobe,
  FaLink,
} from "react-icons/fa6";

// Icône + couleur de marque selon la plateforme.
const SOCIAL_META: { match: string; Icon: IconType; color: string }[] = [
  { match: "linkedin", Icon: FaLinkedinIn, color: "#0a66c2" },
  { match: "facebook", Icon: FaFacebookF, color: "#1877f2" },
  { match: "instagram", Icon: FaInstagram, color: "#e1306c" },
  { match: "github", Icon: FaGithub, color: "#1d1d1c" },
  { match: "twitter", Icon: FaXTwitter, color: "#1d1d1c" },
  { match: "x", Icon: FaXTwitter, color: "#1d1d1c" },
  { match: "site", Icon: FaGlobe, color: "#8200db" },
  { match: "portfolio", Icon: FaGlobe, color: "#8200db" },
];

const getSocialMeta = (plateforme: string) => {
  const p = plateforme.toLowerCase();
  return (
    SOCIAL_META.find((m) => p.includes(m.match)) ?? {
      Icon: FaLink,
      color: "#7a7974",
    }
  );
};

export default function PersoForm() {
  const { cvData, updateField, updateSocialLink } = useCvStore();
  const [showSocials, setShowSocials] = useState(false);

  // Fonction pour convertir l'image en Base64
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      updateField("photo", event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Petite classe utilitaire pour nos select (style identique à shadcn)
  const selectClass =
    "flex h-9 w-full items-center justify-between rounded-md border border-line bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-violet";

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-300">
      <div>
        <h2 className="text-base font-semibold text-ink">
          Informations personnelles
        </h2>
        <p className="text-xs text-ink-soft mt-0.5">
          Les bases de votre identité professionnelle.
        </p>
      </div>

      {/* Noms */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="nom">Nom</Label>
          <Input
            id="nom"
            placeholder="ex: KAMGA"
            value={cvData.nom}
            onChange={(e) => updateField("nom", e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="prenom">Prénom</Label>
          <Input
            id="prenom"
            placeholder="ex: Chantal"
            value={cvData.prenom}
            onChange={(e) => updateField("prenom", e.target.value)}
          />
        </div>
      </div>

      {/* Naissance */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="dateNaissance">Date de naissance</Label>
          <Input
            type="date"
            id="dateNaissance"
            value={cvData.dateNaissance}
            onChange={(e) => updateField("dateNaissance", e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lieuNaissance">Lieu de naissance</Label>
          <Input
            id="lieuNaissance"
            placeholder="ex: Douala"
            value={cvData.lieuNaissance}
            onChange={(e) => updateField("lieuNaissance", e.target.value)}
          />
        </div>
      </div>

      {/* Selects natifs stylisés */}
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="sexe">Sexe</Label>
          <select
            id="sexe"
            className={selectClass}
            value={cvData.sexe}
            onChange={(e) => updateField("sexe", e.target.value)}
          >
            <option value="">--</option>
            <option value="Féminin">Féminin</option>
            <option value="Masculin">Masculin</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="nationalite">Nationalité</Label>
          <select
            id="nationalite"
            className={selectClass}
            value={cvData.nationalite}
            onChange={(e) => updateField("nationalite", e.target.value)}
          >
            <option value="Camerounaise">Camerounaise</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="situationFamiliale">Situation</Label>
          <select
            id="situationFamiliale"
            className={selectClass}
            value={cvData.situationFamiliale}
            onChange={(e) => updateField("situationFamiliale", e.target.value)}
          >
            <option value="">--</option>
            <option value="Célibataire">Célibataire</option>
            <option value="Marié(e)">Marié(e)</option>
            <option value="Divorcé(e)">Divorcé(e)</option>
          </select>
        </div>
      </div>

      <hr className="border-line" />

      {/* Contact */}
      <div>
        <p className="text-xs font-semibold text-ink-soft uppercase tracking-wider mb-3">
          Contact
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-1.5">
            <Label htmlFor="telephone">Tél principal</Label>
            <Input
              id="telephone"
              type="tel"
              placeholder="ex: 690 000 000"
              value={cvData.telephone}
              onChange={(e) => updateField("telephone", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="telephone2">Tél secondaire</Label>
            <Input
              id="telephone2"
              type="tel"
              placeholder="(optionnel)"
              value={cvData.telephone2}
              onChange={(e) => updateField("telephone2", e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email pro</Label>
            <Input
              id="email"
              type="email"
              placeholder="chantal@email.com"
              value={cvData.email}
              onChange={(e) => updateField("email", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="adresse">Adresse complète</Label>
            <Input
              id="adresse"
              placeholder="Quartier, Ville, Pays"
              value={cvData.adresse}
              onChange={(e) => updateField("adresse", e.target.value)}
            />
          </div>
        </div>
      </div>

      <hr className="border-line" />

      {/* Photo */}
      <div>
        <p className="text-xs font-semibold text-ink-soft uppercase tracking-wider mb-3">
          Photo de profil
        </p>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg border-2 border-dashed border-line overflow-hidden bg-surface flex-shrink-0 relative">
            {cvData.photo ? (
              <Image
                src={cvData.photo}
                alt="Photo de profil"
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Camera className="w-6 h-6 text-line" />
              </div>
            )}
          </div>
          <div>
            <Label
              htmlFor="photo-upload"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-xs font-medium ring-offset-paper transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-line bg-paper hover:bg-line text-ink h-8 px-3 cursor-pointer"
            >
              Choisir une photo
            </Label>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
            <p className="text-[10px] text-muted-warm mt-1">
              JPG/PNG, fond neutre recommandé
            </p>
          </div>
        </div>
      </div>

      <hr className="border-line" />

      {/* Liens Sociaux (Collapse) */}
      <div>
        <button
          onClick={() => setShowSocials(!showSocials)}
          className="flex items-center justify-between w-full py-2 hover:text-violet transition-colors group"
        >
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-muted-warm group-hover:text-violet" />
            <span className="text-xs font-semibold text-ink-soft group-hover:text-violet uppercase tracking-wider">
              Informations supplémentaires
            </span>
            <span className="bg-accent text-violet text-[10px] px-1.5 py-0.5 rounded-full font-medium">
              Facultatif
            </span>
          </div>
          {showSocials ? (
            <ChevronUp className="w-4 h-4 text-muted-warm" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-warm" />
          )}
        </button>

        {showSocials && (
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2">
            {cvData.liensSociaux.map((lien, index) => {
              const { Icon, color } = getSocialMeta(lien.plateforme);
              return (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}1a` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <Input
                    placeholder={`${lien.plateforme}...`}
                    value={lien.url}
                    onChange={(e) => updateSocialLink(index, e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
