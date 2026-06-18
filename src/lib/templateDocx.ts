// src/lib/templateDocx.ts
// Export Word « template » : reproduit EXACTEMENT le modèle utilisé (comme le
// PDF visuel) en intégrant la capture du CV pleine page dans un .docx A4.
import { Document, Packer, Paragraph, ImageRun, AlignmentType } from "docx";
import type { CvData } from "../types/cv";
import { captureCvCanvas } from "./captureCv";

// A4 en twips (1/20 pt) : 210×297 mm.
const A4_W_TWIPS = 11906;
const A4_H_TWIPS = 16838;
// A4 en pixels @96dpi (cohérent avec la largeur de capture 794px).
const A4_W_PX = 794;
const A4_H_PX = 1123;

export async function generateTemplateDocx(cv: CvData): Promise<void> {
  const canvas = await captureCvCanvas();
  const base64 = canvas.toDataURL("image/png").split(",")[1];
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));

  // Ajuste l'image dans la page (largeur pleine, hauteur proportionnelle ;
  // si plus haut qu'une page, on réduit pour tenir sur une seule page).
  let w = A4_W_PX;
  let h = Math.round((A4_W_PX * canvas.height) / canvas.width);
  if (h > A4_H_PX) {
    w = Math.round((w * A4_H_PX) / h);
    h = A4_H_PX;
  }

  const doc = new Document({
    creator: "CV Studio",
    title: `CV ${cv.prenom} ${cv.nom}`.trim(),
    sections: [
      {
        properties: {
          page: {
            size: { width: A4_W_TWIPS, height: A4_H_TWIPS },
            margin: { top: 0, bottom: 0, left: 0, right: 0 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new ImageRun({
                data: bytes,
                type: "png",
                transformation: { width: w, height: h },
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const nom = cv.prenom && cv.nom ? `${cv.prenom}_${cv.nom}` : "CV";
  a.href = url;
  a.download = `CV_${nom}_${cv.template}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}
