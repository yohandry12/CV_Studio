// src/lib/cv-utils.ts

// Transforme "2023-05" en "Mai 2023"
export function fmtDate(d: string): string {
  if (!d || typeof d !== 'string') return '';
  const parts = d.split('-');
  const months =['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
  
  let annee, mois;
  if (parts.length >= 3) {
    // Format YYYY-MM-DD
    annee = parts[0];
    mois = parseInt(parts[1], 10);
  } else if (parts.length === 2) {
    // Format YYYY-MM
    annee = parts[0];
    mois = parseInt(parts[1], 10);
  } else {
    return d;
  }
  
  if (isNaN(mois) || mois < 1 || mois > 12) return d;
  return `${months[mois - 1]} ${annee}`;
}

// Transforme un texte avec des tirets en liste de <li>
export function renderBullets(text: string) {
  if (!text) return null;
  const lines = text.split('\n').filter(line => line.trim());
  
  return (
    <ul className="list-disc pl-4 space-y-1 mt-1">
      {lines.map((line, index) => (
        <li key={index}>{line.replace(/^[-•]\s*/, '')}</li>
      ))}
    </ul>
  );
}

// Permet d'assombrir ou éclaircir une couleur HEX (pour les dégradés)
export function lighten(hex: string, percent: number) {
  const num = parseInt(hex.replace("#",""), 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) + amt,
    B = (num >> 8 & 0x00FF) + amt,
    G = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + (B<255?B<1?0:B:255)*0x100 + (G<255?G<1?0:G:255)).toString(16).slice(1);
}