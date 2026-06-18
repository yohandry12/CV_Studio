# Product

## Register

product

> Note: the app default register is **product** (the CV editor is a tool that serves the task). The **library / entry surface is treated as brand** — an editorial gallery that sells the choice of template before the user drops into the editor.

## Users

Job seekers, primarily French-speaking and West/Central African (default nationality "Camerounaise"), including first-time and early-career applicants. Context: building a CV they can download as a polished A4 PDF, often without prior design experience, sometimes on modest hardware. The job to be done: pick a template that fits them, fill in their information once, and get a print-ready PDF that looks professional.

## Product Purpose

A CV generator where the user first lands in a **library** of CV templates, browses each one (preview, description, background imagery), picks the one that fits, then fills a stepped form whose data maps live into the chosen template and exports to PDF. Success = a user who arrives, recognizes a template they want, and leaves with a downloaded CV that looks designed, not generated.

## Brand Personality

Warm, human, encouraging. Confident without being corporate. Three words: **approachable, crafted, reassuring.** The library should feel like flipping through a well-made portfolio of options, not a settings panel. Tone of copy: plain, direct, second person ("Choisissez votre modèle"), never jargon. The editor itself stays calm and out of the way so the CV is the hero.

## Anti-references

- **Generic SaaS cream + violet template look.** The default Next/Tailwind gradient-card aesthetic. Avoid even though the palette includes cream and violet — lean on the full multi-accent palette and editorial layout so it never reads as the default.
- **Canva / Word clutter.** No dense toolbars, no wall of visible options. Progressive disclosure; show choices when they matter.
- **Cold corporate LinkedIn blue.** No rigid, sterile corporate-blue identity.

## Design Principles

1. **The CV is the hero.** Chrome recedes; the template preview and the user's content carry the visual weight.
2. **Choose before you fill.** The library-first flow means the template decision is a real, considered moment — give it room and craft, don't bury it in a dropdown.
3. **Show, don't list.** Templates are sold by their preview and feel (background imagery, real layout), not by feature bullets.
4. **One honest path.** Linear, legible flow: browse → pick → fill → export. No dead ends, no orphan routes.
5. **Designed, not generated.** Every surface should pass the "a human made this" bar; reject category-reflex layouts.

## Accessibility & Inclusion

WCAG 2.2 AA. Body text ≥4.5:1, large text ≥3:1, placeholders held to 4.5:1. Full keyboard navigation for the library and the stepper. `prefers-reduced-motion` alternative for every gallery/reveal animation (crossfade or instant). Don't rely on color alone to signal the selected template (use border + check + label). Target usable on mid-range hardware.
