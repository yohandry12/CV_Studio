// src/components/layout/Header.tsx
"use client";

import {
  FileText,
  Download,
  Loader2,
  AlertCircle,
  X,
  ShieldCheck,
  FileType,
  PenLine,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { useState, useEffect, useRef } from "react";
import { useCvStore } from "../../store/useCvStore";
import { generateAtsPdf } from "../../lib/atsPdf";
import { generateCvDocx } from "../../lib/cvDocx";
import { generateTemplateDocx } from "../../lib/templateDocx";
import CvSwitcher from "./CvSwitcher";

export default function Header() {
  const { cvData } = useCvStore();
  const [isExporting, setIsExporting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [wordOpen, setWordOpen] = useState(false);
  const wordRef = useRef<HTMLDivElement>(null);

  // Ferme le menu Word au clic extérieur.
  useEffect(() => {
    if (!wordOpen) return;
    const onClick = (e: MouseEvent) => {
      if (wordRef.current && !wordRef.current.contains(e.target as Node))
        setWordOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [wordOpen]);

  const exportTemplateDocx = async () => {
    setWordOpen(false);
    setErrorMessage(null);
    try {
      await generateTemplateDocx(cvData);
    } catch {
      setErrorMessage("Erreur lors de la génération du Word (template).");
    }
  };

  const handleExport = async () => {
    // 1. On cible spécifiquement la div qui contient LE CV (sans le zoom)
    const element = document.getElementById("cv-document");

    if (!element) {
      setErrorMessage(
        "Erreur : Impossible de trouver le document CV à exporter.",
      );
      return;
    }

    setIsExporting(true);
    setErrorMessage(null);

    try {
      // 2. Import dynamique (client uniquement) + capture partagée.
      const [{ jsPDF }, { captureCvCanvas }] = await Promise.all([
        import("jspdf"),
        import("../../lib/captureCv"),
      ]);

      // 3. Capture du document à la largeur A4 exacte (794px = 210mm @96dpi).
      const canvas = await captureCvCanvas();
      if (!canvas.width || !canvas.height) {
        throw new Error("Capture vide du document CV.");
      }

      // 4. Couleur de fond réelle du modèle (coin haut-gauche) pour combler
      //    la page sans bandes blanches (utile pour les modèles sombres).
      const ctx = canvas.getContext("2d");
      const px = ctx?.getImageData(4, 4, 1, 1).data;
      const bgR = px ? px[0] : 255;
      const bgG = px ? px[1] : 255;
      const bgB = px ? px[2] : 255;

      // 5. Mise en page A4.
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const pageW = pdf.internal.pageSize.getWidth(); // 210
      const pageH = pdf.internal.pageSize.getHeight(); // 297
      const pxPerMm = canvas.width / pageW;
      const imgHmm = canvas.height / pxPerMm;

      const fillPage = () => {
        pdf.setFillColor(bgR, bgG, bgB);
        pdf.rect(0, 0, pageW, pageH, "F");
      };

      if (imgHmm <= pageH * 1.4) {
        // Modèle ~1 page : on ajuste à UNE seule page (zéro page orpheline).
        // On comble la page avec la couleur du modèle puis on centre l'image.
        const scale = Math.min(1, pageH / imgHmm);
        const w = pageW * scale;
        const h = imgHmm * scale;
        fillPage();
        pdf.addImage(
          canvas.toDataURL("image/jpeg", 1),
          "JPEG",
          (pageW - w) / 2,
          0,
          w,
          h,
        );
      } else {
        // CV long : pagination par tranches exactes (fond rempli, sans blanc).
        const pageHpx = Math.floor(pageH * pxPerMm);
        let offset = 0;
        let first = true;
        while (offset < canvas.height) {
          const sliceHpx = Math.min(pageHpx, canvas.height - offset);
          const slice = document.createElement("canvas");
          slice.width = canvas.width;
          slice.height = sliceHpx;
          const sctx = slice.getContext("2d");
          if (sctx) {
            sctx.fillStyle = `rgb(${bgR},${bgG},${bgB})`;
            sctx.fillRect(0, 0, slice.width, slice.height);
            sctx.drawImage(
              canvas,
              0,
              offset,
              canvas.width,
              sliceHpx,
              0,
              0,
              canvas.width,
              sliceHpx,
            );
          }
          if (!first) pdf.addPage();
          first = false;
          fillPage();
          pdf.addImage(
            slice.toDataURL("image/jpeg", 1),
            "JPEG",
            0,
            0,
            pageW,
            sliceHpx / pxPerMm,
          );
          offset += sliceHpx;
        }
      }

      const nom =
        cvData.prenom && cvData.nom ? `${cvData.prenom}_${cvData.nom}` : "CV";
      pdf.save(`CV_${nom}_Santa_Lucia.pdf`);
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      setErrorMessage(
        "Une erreur est survenue lors de la création du fichier PDF.",
      );
    } finally {
      setIsExporting(false); // On arrête le loader
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md border-b border-line print:hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Logo & Titre */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet flex items-center justify-center">
              <FileText className="text-white w-4 h-4" />
            </div>
            <span className="font-[family-name:var(--font-display)] font-semibold text-base tracking-[-0.02em] text-ink">
              CV&nbsp;Studio
            </span>
            <div className="ml-2 pl-2 border-l border-line">
              <CvSwitcher />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/lettre"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-md text-xs font-medium border border-line text-ink-soft hover:bg-surface transition-colors"
            >
              <PenLine className="w-4 h-4" />
              <span>Lettre IA</span>
            </Link>

            <Link
              href="/ats"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-md text-xs font-medium border border-line text-ink-soft hover:bg-surface transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Vérifier sur l&apos;ATS</span>
            </Link>

            <Button
              onClick={() => generateAtsPdf(cvData)}
              variant="outline"
              size="sm"
              className="hidden md:flex items-center gap-2 h-9 text-xs border-line text-ink-soft hover:bg-surface"
            >
              <FileType className="w-4 h-4" />
              <span>PDF ATS (texte)</span>
            </Button>

            <div ref={wordRef} className="relative hidden md:block">
              <Button
                onClick={() => setWordOpen((v) => !v)}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 h-9 text-xs border-line text-ink-soft hover:bg-surface"
              >
                <FileType className="w-4 h-4" />
                <span>Word</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </Button>
              {wordOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border border-line bg-paper shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
                  <button
                    onClick={() => {
                      setWordOpen(false);
                      generateCvDocx(cvData);
                    }}
                    className="w-full text-left px-3 py-2.5 hover:bg-surface"
                  >
                    <p className="text-sm font-medium text-ink">Word (ATS)</p>
                    <p className="text-[11px] text-ink-soft">
                      Texte mono-colonne, lisible par les ATS.
                    </p>
                  </button>
                  <button
                    onClick={exportTemplateDocx}
                    className="w-full text-left px-3 py-2.5 border-t border-line hover:bg-surface"
                  >
                    <p className="text-sm font-medium text-ink">
                      Word (template)
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      Reproduit exactement le modèle choisi.
                    </p>
                  </button>
                </div>
              )}
            </div>

            <Button
              onClick={handleExport}
              disabled={isExporting}
              size="sm"
              className="bg-ink hover:bg-ink/90 text-white flex items-center gap-2 h-9 text-xs disabled:opacity-70 transition-colors"
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>
                {isExporting ? "Génération en cours..." : "Télécharger le PDF"}
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Toast d'erreur */}
      {errorMessage && (
        <div className="fixed bottom-4 right-4 z-[70] flex items-start gap-3 bg-red-50 border border-red-200 text-red-800 text-sm rounded-xl px-4 py-3 shadow-lg max-w-sm animate-in slide-in-from-bottom-4">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
          <span className="flex-1">{errorMessage}</span>
          <button
            onClick={() => setErrorMessage(null)}
            aria-label="Fermer"
            className="text-red-400 hover:text-red-600 shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
