// src/lib/cvDocx.ts
// Export Word (.docx) TEXTE, mono-colonne, optimisé ATS (Word est le format
// préféré de la plupart des ATS). Contenu = vrai texte, pas une image.
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  BorderStyle,
} from "docx";
import type { CvData } from "../types/cv";

function fmt(d: string): string {
  if (!d) return "";
  const m = d.match(/^(\d{4})-(\d{2})/);
  return m ? `${m[2]}/${m[1]}` : d;
}

function heading(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 220, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "999999" } },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        bold: true,
        size: 24, // demi-points → 12pt
        color: "333333",
      }),
    ],
  });
}

function body(text: string, opts: { italic?: boolean; bold?: boolean } = {}) {
  return new Paragraph({
    spacing: { after: 60 },
    children: [
      new TextRun({ text, size: 21, italics: opts.italic, bold: opts.bold }),
    ],
  });
}

export async function generateCvDocx(cv: CvData): Promise<void> {
  const blocks: Paragraph[] = [];

  // ── En-tête ──
  blocks.push(
    new Paragraph({
      heading: HeadingLevel.TITLE,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${cv.prenom} ${cv.nom}`.trim() || "Prénom Nom",
          bold: true,
          size: 40,
        }),
      ],
    }),
  );
  if (cv.posteVise)
    blocks.push(
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({ text: cv.posteVise, size: 24, color: "555555" }),
        ],
      }),
    );

  const contact = [cv.email, cv.telephone, cv.telephone2, cv.adresse]
    .filter(Boolean)
    .join("  |  ");
  if (contact)
    blocks.push(
      new Paragraph({
        children: [new TextRun({ text: contact, size: 20, color: "444444" })],
      }),
    );

  const socials = cv.liensSociaux
    .filter((l) => l.url.trim())
    .map((l) => `${l.plateforme}: ${l.url}`)
    .join("  |  ");
  if (socials)
    blocks.push(
      new Paragraph({
        children: [new TextRun({ text: socials, size: 18, color: "666666" })],
      }),
    );

  const infos = [
    cv.dateNaissance && `Né(e) le ${fmt(cv.dateNaissance)}`,
    cv.lieuNaissance && `à ${cv.lieuNaissance}`,
    cv.nationalite && `Nationalité : ${cv.nationalite}`,
    cv.situationFamiliale,
  ]
    .filter(Boolean)
    .join("  |  ");
  if (infos)
    blocks.push(
      new Paragraph({
        spacing: { before: 40 },
        children: [new TextRun({ text: infos, size: 18, color: "666666" })],
      }),
    );

  // ── Résumé ──
  if (cv.objectif.trim()) {
    blocks.push(heading("Résumé"));
    blocks.push(body(cv.objectif.trim()));
  }

  // ── Expériences ──
  const exps = cv.experiences.filter((e) => e.poste.trim());
  if (exps.length) {
    blocks.push(heading("Expérience professionnelle"));
    for (const e of exps) {
      const period = `${fmt(e.dateDebut)} - ${e.actuel ? "Présent" : fmt(e.dateFin)}`;
      blocks.push(body(e.poste, { bold: true }));
      blocks.push(
        body([e.entreprise, e.lieu, period].filter(Boolean).join(" — "), {
          italic: true,
        }),
      );
      for (const l of e.description.split("\n").filter((x) => x.trim()))
        blocks.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 40 },
            children: [
              new TextRun({ text: l.replace(/^[-•]\s*/, ""), size: 21 }),
            ],
          }),
        );
    }
  }

  // ── Formation ──
  const forms = cv.formations.filter((f) => f.diplome.trim());
  if (forms.length) {
    blocks.push(heading("Formation"));
    for (const f of forms) {
      const period = [fmt(f.dateDebut), fmt(f.dateFin)]
        .filter(Boolean)
        .join(" - ");
      blocks.push(body(f.diplome, { bold: true }));
      blocks.push(
        body([f.etablissement, f.lieu, period].filter(Boolean).join(" — "), {
          italic: true,
        }),
      );
      if (f.description.trim()) blocks.push(body(f.description));
    }
  }

  // ── Compétences ──
  const comps = cv.competences.filter((c) => c.nom.trim());
  if (comps.length) {
    blocks.push(heading("Compétences"));
    blocks.push(body(comps.map((c) => c.nom).join(", ")));
  }

  // ── Langues ──
  const langs = cv.langues.filter((l) => l.nom.trim());
  if (langs.length) {
    blocks.push(heading("Langues"));
    blocks.push(body(langs.map((l) => `${l.nom} (${l.niveau})`).join(", ")));
  }

  // ── Centres d'intérêt ──
  if (cv.loisirs.trim()) {
    blocks.push(heading("Centres d'intérêt"));
    blocks.push(body(cv.loisirs));
  }

  const doc = new Document({
    creator: "CV Studio",
    title: `CV ${cv.prenom} ${cv.nom}`.trim(),
    sections: [
      {
        properties: {
          page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } },
        },
        children: blocks,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const nom = cv.prenom && cv.nom ? `${cv.prenom}_${cv.nom}` : "CV";
  a.href = url;
  a.download = `CV_${nom}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}
