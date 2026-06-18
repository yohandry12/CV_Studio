// src/lib/pdfText.ts
// Extraction du texte d'un PDF via pdf.js (côté client uniquement).
// Sert au test de parsabilité réel de l'ATS : ce que la machine lit vraiment.

export async function extractPdfText(file: File): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  // Worker bundlé (Turbopack résout l'URL de l'asset).
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();

  const data = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data }).promise;

  let out = "";
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const items = content.items as Array<{ str?: string }>;
    out += items.map((it) => it.str ?? "").join(" ") + "\n";
  }
  await doc.destroy();
  return out.trim();
}
