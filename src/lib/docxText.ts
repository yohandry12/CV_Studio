// src/lib/docxText.ts
// Extraction du texte brut d'un fichier Word (.docx) via mammoth (côté client).
// Sert au test de parsabilité ATS : ce que la machine lit réellement.

export async function extractDocxText(file: File): Promise<string> {
  const mammoth = await import("mammoth");
  const arrayBuffer = await file.arrayBuffer();
  const { value } = await mammoth.extractRawText({ arrayBuffer });
  return value.trim();
}

// Détecte un fichier Word (.docx) d'après son nom ou son type MIME.
export function isDocx(file: File): boolean {
  return (
    file.name.toLowerCase().endsWith(".docx") ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  );
}
