# CV Studio

Générateur de CV en ligne, au format A4, avec export PDF et Word. On choisit un
modèle, on remplit ses informations une seule fois, et elles se placent
automatiquement dans la mise en page choisie.

L'application est entièrement en français et pensée pour le marché francophone.

## Fonctionnalités

- **Librairie de 9 modèles** — du sobre et intemporel au sombre et graphique.
  Chaque modèle a ses couleurs, sa typographie et sa mise en page par défaut.
- **Éditeur unique** — vos informations sont saisies une fois puis réutilisées
  sur tous les modèles ; changez de design sans re-saisir quoi que ce soit.
- **Personnalisation** — couleurs, polices, tailles, espacements, largeur de
  colonne, style des compétences (barres / puces), photo optionnelle.
- **Export PDF & Word (DOCX)** — rendu fidèle au format A4, prêt à envoyer.
- **Lettre de motivation assistée par IA** — générée à partir des données du CV.
- **Vérificateur ATS** — importez un PDF ou un DOCX, l'app en extrait le texte,
  le note et suggère des mots-clés pour passer les filtres de recrutement
  automatisés.
- **Assistant IA intégré** — un chatbot (mascotte animée) qui aide à rédiger et
  améliorer le CV.
- **Choix du fournisseur IA** — Ollama (local, sans clé API), Claude (Anthropic),
  Gemini (Google), DeepSeek ou NVIDIA NIM.

## Stack technique

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) + Radix UI
- [Zustand](https://zustand-demo.pmnd.rs) pour l'état
- Export : `jspdf`, `html2pdf.js`, `html2canvas`, `docx`
- Import & lecture : `pdfjs-dist`, `mammoth` (DOCX)
- Animations : `anime.js`

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3001](http://localhost:3001).

### Configuration de l'IA

Les fonctions IA (lettre de motivation, ATS, assistant) fonctionnent avec
plusieurs fournisseurs. Ollama tourne en local sans clé API ; les autres
(Claude, Gemini, DeepSeek, NVIDIA) nécessitent une clé, à renseigner dans les
variables d'environnement. Le fournisseur se choisit directement dans
l'interface.

## Scripts

| Commande        | Rôle                          |
| --------------- | ----------------------------- |
| `npm run dev`   | Serveur de développement      |
| `npm run build` | Build de production           |
| `npm run start` | Lancer le build de production |
| `npm run lint`  | Linter ESLint                 |
