// // src/lib/normalizeColors.ts

// /**
//  * Remplace toutes les couleurs CSS modernes non supportées par html2canvas
//  * (oklch, lab, lch, color(), display-p3, etc.) par leur équivalent hex/rgb
//  * calculé via getComputedStyle sur un élément temporaire.
//  *
//  * À appeler juste avant html2canvas().
//  */

// // Propriétés CSS de couleur à normaliser — liste fermée et type-safe
// const COLOR_PROPS = [
//   "backgroundColor",
//   "color",
//   "borderTopColor",
//   "borderRightColor",
//   "borderBottomColor",
//   "borderLeftColor",
//   "outlineColor",
//   "fill",
//   "stroke",
// ] as const;

// type ColorProp = (typeof COLOR_PROPS)[number];

// // Garde compile-time : s'assure que chaque prop est une vraie clé de CSSStyleDeclaration
// type AssertCSSProp = ColorProp extends keyof CSSStyleDeclaration ? true : never;
// // eslint-disable-next-line @typescript-eslint/no-unused-vars
// const _assert: AssertCSSProp = true;

// interface StyleOverride {
//   el: HTMLElement;
//   prop: ColorProp;
//   original: string;
// }

// const UNSUPPORTED_PATTERN = /\b(oklch|oklab|lab|lch|color\s*\(|hwb)\s*\(/i;

// /** camelCase → kebab-case  (backgroundColor → background-color) */
// const toKebab = (prop: string) =>
//   prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

// export function normalizeColorsForCanvas(element: HTMLElement): () => void {
//   const overrides: StyleOverride[] = [];

//   const allElements = [
//     element,
//     ...Array.from(element.querySelectorAll<HTMLElement>("*")),
//   ];

//   for (const el of allElements) {
//     const computed = getComputedStyle(el);

//     for (const prop of COLOR_PROPS) {
//       // computed[prop] est typé string car ColorProp extends keyof CSSStyleDeclaration
//       const value = computed[prop] as string;
//       if (!value || !UNSUPPORTED_PATTERN.test(value)) continue;

//       const resolved = resolveColor(value);

//       // Lecture de la valeur inline actuelle — on passe par getPropertyValue
//       // pour éviter toute indexation string sur CSSStyleDeclaration
//       const original = el.style.getPropertyValue(toKebab(prop));

//       overrides.push({ el, prop, original });
//       el.style.setProperty(toKebab(prop), resolved);
//     }
//   }

//   // Cleanup : restaure tous les styles originaux après la capture
//   return () => {
//     for (const { el, prop, original } of overrides) {
//       el.style.setProperty(toKebab(prop), original);
//     }
//   };
// }

// /**
//  * Résout une couleur CSS moderne en rgb() en laissant le navigateur
//  * faire la conversion via getComputedStyle sur un élément probe temporaire.
//  */
// function resolveColor(color: string): string {
//   const probe = document.createElement("div");
//   probe.style.cssText = [
//     "position:absolute",
//     "width:1px",
//     "height:1px",
//     "opacity:0",
//     "pointer-events:none",
//     `background-color:${color}`,
//   ].join(";");

//   document.body.appendChild(probe);
//   const resolved = getComputedStyle(probe).backgroundColor;
//   document.body.removeChild(probe);

//   return resolved && resolved !== "rgba(0, 0, 0, 0)" ? resolved : "#ffffff";
// }

// src/lib/normalizeColors.ts

/**
 * Stratégie : html2canvas relit les <style> du clone interne, pas les styles
 * inline patchés. La seule approche fiable est donc de réécrire le texte CSS
 * des <style> dans le document cloné (via onclone) pour y remplacer toutes
 * les couleurs modernes par leur équivalent rgb().
 *
 * Usage dans html2canvas :
 *   onclone: (clonedDoc) => patchClonedDocument(clonedDoc)
 */

const UNSUPPORTED_RE = /(oklch|oklab|lab|lch|hwb|color)\s*\([^)]+\)/gi;

/**
 * À appeler dans le callback `onclone` de html2canvas.
 * Parcourt tous les <style> du document cloné et remplace les
 * couleurs modernes par leur équivalent rgb() résolu par le navigateur.
 */
export function patchClonedDocument(clonedDoc: Document): void {
  // 1. Patch des feuilles de style inline (<style>)
  const styleEls = Array.from(clonedDoc.querySelectorAll("style"));
  for (const styleEl of styleEls) {
    styleEl.textContent = replaceModernColors(styleEl.textContent ?? "");
  }

  // 2. Patch des styles inline sur chaque élément (style="...")
  const allEls = Array.from(clonedDoc.querySelectorAll<HTMLElement>("[style]"));
  for (const el of allEls) {
    el.setAttribute(
      "style",
      replaceModernColors(el.getAttribute("style") ?? ""),
    );
  }
}

/**
 * Remplace chaque occurrence d'une couleur CSS moderne dans une chaîne CSS
 * par son équivalent rgb() calculé par le navigateur.
 */
function replaceModernColors(css: string): string {
  return css.replace(UNSUPPORTED_RE, (match) => resolveColor(match));
}

/**
 * Résout n'importe quelle couleur CSS (même oklch/lab) en rgb()
 * en laissant le moteur du navigateur faire la conversion.
 */
function resolveColor(color: string): string {
  try {
    const probe = document.createElement("div");
    probe.style.cssText =
      `position:absolute;width:1px;height:1px;opacity:0;` +
      `pointer-events:none;background-color:${color}`;
    document.body.appendChild(probe);
    const result = getComputedStyle(probe).backgroundColor;
    document.body.removeChild(probe);
    // Si le navigateur retourne transparent, on garde le fallback blanc
    return result && result !== "rgba(0, 0, 0, 0)" ? result : "#ffffff";
  } catch {
    return "#ffffff";
  }
}
