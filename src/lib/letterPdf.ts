// src/lib/letterPdf.ts
// Export PDF TEXTE d'une lettre de motivation (sélectionnable, mono-colonne).
import { jsPDF } from "jspdf";
import type { CvData } from "../types/cv";

export function generateLetterPdf(
  cv: CvData,
  body: string,
  opts: { entreprise?: string; ville?: string } = {},
): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 56;
  const maxW = W - M * 2;
  let y = M;

  const ensure = (h: number) => {
    if (y + h > H - M) {
      doc.addPage();
      y = M;
    }
  };

  const line = (
    s: string,
    size: number,
    style: "normal" | "bold" = "normal",
    color = 30,
    gap = 5,
  ) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(s, maxW) as string[];
    for (const l of lines) {
      ensure(size + gap);
      doc.text(l, M, y);
      y += size + gap;
    }
  };

  // ── Expéditeur (en-tête CV) ──
  line(`${cv.prenom} ${cv.nom}`.trim() || "Prénom Nom", 13, "bold", 20, 4);
  const contact = [cv.adresse, cv.telephone, cv.email]
    .filter(Boolean)
    .join("  ·  ");
  if (contact) line(contact, 10, "normal", 80, 4);
  y += 14;

  // ── Destinataire + date (aligné à droite) ──
  if (opts.entreprise?.trim()) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(30);
    doc.text(opts.entreprise.trim(), W - M, y, { align: "right" });
    y += 16;
  }
  const dateStr = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const lieu = opts.ville?.trim() || cv.adresse?.split(",").pop()?.trim();
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80);
  doc.text(`${lieu ? lieu + ", le " : "Le "}${dateStr}`, W - M, y, {
    align: "right",
  });
  y += 28;

  // ── Objet ──
  if (cv.posteVise?.trim()) {
    line(
      `Objet : Candidature au poste de ${cv.posteVise.trim()}`,
      11,
      "bold",
      25,
      6,
    );
    y += 8;
  }

  // ── Corps (paragraphes séparés par lignes vides) ──
  for (const para of body.split(/\n{2,}/)) {
    const t = para.trim();
    if (!t) continue;
    line(t, 11, "normal", 35, 5);
    y += 10;
  }

  const nom = cv.prenom && cv.nom ? `${cv.prenom}_${cv.nom}` : "candidat";
  doc.save(`Lettre_motivation_${nom}.pdf`);
}
