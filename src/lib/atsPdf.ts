// src/lib/atsPdf.ts
// Export d'un PDF TEXTE (sélectionnable), mono-colonne, optimisé ATS.
// Contrairement à l'export visuel (html2canvas → image), ce PDF est
// réellement lisible par les ATS car le contenu est du vrai texte.
import { jsPDF } from "jspdf";
import type { CvData } from "../types/cv";

function fmt(d: string): string {
  if (!d) return "";
  const m = d.match(/^(\d{4})-(\d{2})/);
  if (m) return `${m[2]}/${m[1]}`;
  return d;
}

export function generateAtsPdf(cv: CvData): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;
  const maxW = W - M * 2;
  let y = M;

  const ensure = (h: number) => {
    if (y + h > H - M) {
      doc.addPage();
      y = M;
    }
  };

  const text = (
    s: string,
    size: number,
    style: "normal" | "bold" | "italic" = "normal",
    color = 30,
    gap = 4,
  ) => {
    if (!s) return;
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(s, maxW) as string[];
    for (const line of lines) {
      ensure(size + gap);
      doc.text(line, M, y);
      y += size + gap;
    }
  };

  const rule = () => {
    ensure(14);
    y += 4;
    doc.setDrawColor(200);
    doc.setLineWidth(0.6);
    doc.line(M, y, W - M, y);
    y += 12;
  };

  const heading = (s: string) => {
    ensure(26);
    y += 8;
    text(s.toUpperCase(), 12, "bold", 90, 6);
    doc.setDrawColor(170);
    doc.setLineWidth(0.8);
    doc.line(M, y - 2, M + 60, y - 2);
    y += 4;
  };

  // ── En-tête : nom, titre, contact ──
  text(`${cv.prenom} ${cv.nom}`.trim() || "Prénom Nom", 22, "bold", 20, 6);
  if (cv.posteVise) text(cv.posteVise, 12, "normal", 90, 6);
  const contact = [cv.email, cv.telephone, cv.telephone2, cv.adresse]
    .filter(Boolean)
    .join("  |  ");
  text(contact, 10, "normal", 70, 5);
  const socials = cv.liensSociaux
    .filter((l) => l.url.trim())
    .map((l) => `${l.plateforme}: ${l.url}`)
    .join("  |  ");
  if (socials) text(socials, 9, "normal", 90, 5);
  rule();

  const infos = [
    cv.dateNaissance && `Né(e) le ${fmt(cv.dateNaissance)}`,
    cv.lieuNaissance && `à ${cv.lieuNaissance}`,
    cv.nationalite && `Nationalité : ${cv.nationalite}`,
    cv.situationFamiliale,
  ]
    .filter(Boolean)
    .join("  |  ");
  if (infos) {
    text(infos, 9, "normal", 90, 5);
    y += 4;
  }

  // ── Résumé ──
  if (cv.objectif.trim()) {
    heading("Résumé");
    text(cv.objectif.trim(), 10, "normal", 40, 5);
  }

  // ── Expériences ──
  const exps = cv.experiences.filter((e) => e.poste.trim());
  if (exps.length) {
    heading("Expérience professionnelle");
    for (const e of exps) {
      const period = `${fmt(e.dateDebut)} - ${e.actuel ? "Présent" : fmt(e.dateFin)}`;
      text(`${e.poste}`, 11, "bold", 25, 4);
      text(
        [e.entreprise, e.lieu, period].filter(Boolean).join(" — "),
        10,
        "italic",
        80,
        4,
      );
      for (const line of e.description.split("\n").filter((l) => l.trim()))
        text(`• ${line.replace(/^[-•]\s*/, "")}`, 10, "normal", 40, 4);
      y += 6;
    }
  }

  // ── Formation ──
  const forms = cv.formations.filter((f) => f.diplome.trim());
  if (forms.length) {
    heading("Formation");
    for (const f of forms) {
      const period = [fmt(f.dateDebut), fmt(f.dateFin)]
        .filter(Boolean)
        .join(" - ");
      text(f.diplome, 11, "bold", 25, 4);
      text(
        [f.etablissement, f.lieu, period].filter(Boolean).join(" — "),
        10,
        "italic",
        80,
        4,
      );
      if (f.description.trim()) text(f.description, 10, "normal", 40, 4);
      y += 6;
    }
  }

  // ── Compétences ──
  const comps = cv.competences.filter((c) => c.nom.trim());
  if (comps.length) {
    heading("Compétences");
    text(comps.map((c) => c.nom).join(", "), 10, "normal", 40, 5);
  }

  // ── Langues ──
  const langs = cv.langues.filter((l) => l.nom.trim());
  if (langs.length) {
    heading("Langues");
    text(
      langs.map((l) => `${l.nom} (${l.niveau})`).join(", "),
      10,
      "normal",
      40,
      5,
    );
  }

  // ── Centres d'intérêt ──
  if (cv.loisirs.trim()) {
    heading("Centres d'intérêt");
    text(cv.loisirs, 10, "normal", 40, 5);
  }

  const nom = cv.prenom && cv.nom ? `${cv.prenom}_${cv.nom}` : "CV";
  doc.save(`CV_${nom}_ATS.pdf`);
}
