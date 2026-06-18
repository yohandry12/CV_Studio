// src/lib/captureCv.ts
// Capture du document CV rendu (#cv-document) en canvas, à la largeur A4
// exacte (794px). Partagé par l'export PDF visuel et l'export Word « template ».
//
// On utilise modern-screenshot (rendu via SVG foreignObject par le navigateur
// lui-même) : il supporte nativement les couleurs CSS modernes de Tailwind v4
// (oklch, color-mix(in oklab, …)), contrairement à html2canvas qui rendait une
// image vide sur les modèles utilisant ces utilitaires.
import { domToCanvas } from "modern-screenshot";

export async function captureCvCanvas(): Promise<HTMLCanvasElement> {
  const el = document.getElementById("cv-document");
  if (!el) throw new Error("Document CV introuvable.");
  return domToCanvas(el, {
    scale: 3, // texte net
    backgroundColor: "#ffffff",
    width: 794, // largeur A4 @96dpi
    height: el.offsetHeight,
  });
}
