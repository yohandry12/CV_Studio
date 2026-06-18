# Design

Visual system for the CV generator. App register is **product**; the library/entry surface is **brand** (editorial gallery). Source of truth for tokens is `src/app/globals.css`.

## Theme

Light, warm-neutral editorial. The body canvas is parchment (`#f8f7f2`), not white, carrying warmth through surface rather than tinted grays. Ink is near-black warm (`#1d1d1c`). Color strategy is **full palette**: a set of saturated accents (violet, tangerine, aqua, coral, mint) each owned by a template identity, used deliberately, never all at once on one surface. This is what keeps it off the generic cream+violet SaaS default.

## Color

- `--canvas` #f8f7f2 — page background (parchment)
- `--surface` #edeae4 — raised panels (linen)
- `--paper` #ffffff — cards, inputs
- `--ink` #1d1d1c — primary text
- `--ink-soft` #43423e — secondary text
- `--muted-warm` #7a7974 — tertiary (held to ≥4.5:1 on canvas)
- `--line` #d8d6ce — borders, hairlines
- `--twilight` #190922 — deep contrast surface
- Accents (per-template identity): `--accent-violet` #8200db, `--accent-tangerine` #ff9147, `--accent-aqua` #4ad5e8, `--accent-coral` #ee5968, `--accent-mint` #00a63e

CV templates keep their own internal palettes (export-safe hex) and are unaffected by chrome tokens.

## Typography

- Display: **Bricolage Grotesque** (`--font-display`) — expressive headings (substitute for the brand's `new-kansas`).
- Body: **Nunito Sans** (`--font-body`) — humanist, legible at small sizes.
- Pairing is on a contrast axis (expressive display + humanist body), one weight ramp each.
- Scale: caption 12 / body-sm 14 / body 16 / subheading 20 / heading-sm 28 / heading 48 / display clamp ≤ 64px. Hierarchy via scale + weight (≥1.25 step).

## Layout

- Page max width 1200px. Section gap 64px.
- Library gallery: featured-first asymmetric layout (avoids the uniform card grid). Each template is a "poster" tile carrying a real scaled preview of the template as its visual — show, don't tell.
- Radii: cards/inputs/buttons 12px, large cards 16px, special 24px, pills full.

## Motion

- Ease-out (quart/expo). Gallery tiles: staggered fade+rise on load, lift on hover, preview parallax-lite. Every animation has a `prefers-reduced-motion` crossfade/instant fallback.
- Reveals enhance already-visible content; never gate visibility on a transition.

## Components

- **TemplateCard** (`src/components/library/`): themed background panel + scaled live template preview + name/tagline/description + "Choisir ce modèle" CTA. Selected/keyboard state shown by border + check + label, not color alone.
- Editor chrome (`Header`, stepper, forms) stays functional; aligned to tokens in a later pass.

## Accessibility

WCAG 2.2 AA. Keyboard-navigable gallery and stepper. Contrast verified for body/placeholder. Reduced-motion alternatives required.
