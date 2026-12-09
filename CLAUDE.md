# Portfolio di Nicolas Brazzo

Sito personale in React 19 + Vite, Tailwind CSS v4, GSAP e Lenis. JavaScript, niente TypeScript.

## Redesign in corso (branch `redesign-ascii`)

Il sito sta passando dal vecchio design ("carta e grafite", accento giallo) al nuovo: notte, una luce lavanda, figure ASCII.

- **Design system**: `design-system/README.md` (le regole) e `design-system/tokens.json` (i valori). Leggi il README prima di qualsiasi lavoro di UI.
- **Componenti**: `design-system/components/<Nome>.md` dice cosa fa ogni componente e cosa fornisce chi lo usa. `design-system/components/components.css` è lo stile di riferimento, già scritto sui token.
- **Prototipo**: `design-system/prototype/Main.dc.html` è la pagina completa disegnata nel canvas, con il motore ASCII e le animazioni. È il riferimento per layout, testi e comportamento di ogni sezione. Le immagini lì puntano a `/_blob/…` dell'artifact, che da qui non si raggiunge: sono già copiate nel repo.
  - `/_blob/8be26ff574d07a0a4f4d8b4830b1cc2f` → `src/assets/ascii/ritratto.webp` (hero)
  - `/_blob/02a6baa27a17b8ac290c3ea7c637eb25` → `src/assets/ascii/mano-robot.webp` (claim, mano sinistra, rampa code)
  - `/_blob/50d1fbea975b6fa81f15a11ee09e53d5` → `src/assets/ascii/mano-umana.webp` (claim, mano destra, rampa human)
  - `/_blob/ed5c69689055418c16b3f83c03d0c58c` → `src/assets/ascii/cavallo.webp` (stack, sfondo)
  - `/_blob/b62d04e64ae137b75399777b77081e47` e `/_blob/ec267d2ed4907013b6b72d1583c03f74` sono le copertine di ReadIt e Volta, progetti tolti dal portfolio: non hanno più una copia nel repo.
- **Progetti**: Design X-Ray, Futura, NASA NEO Dashboard, dati in `src/data/projects.js`. Le immagini sono in `src/assets/projects/<progetto>/`, in WebP con nomi descrittivi; ogni progetto ha una copertina (`image` + `imageAlt`) e una galleria di 4 immagini (`gallery: [{ src, alt }]`).
  - Le foto della sezione "chi sono" non esistono ancora: nel prototipo sono riquadri vuoti. Restano segnaposto finché Nicolas non le fornisce.
- I file in `design-system/` sono una copia degli artifact su claude.ai: non si modificano qui. Se una regola va cambiata, si cambia il design system e si ricopia.

## Regole di UI

- Colori, font, spaziature, raggi e ombre solo dai token, tramite le classi di Tailwind (`bg-ground`, `text-ink-soft`, `border-edge`, `text-label`, `shadow-frame`, `rounded-lg`) o `var(--color-…)`. Mai valori scritti a mano; l'unico colore letterale ammesso è `transparent`.
- Il tema è `src/styles/theme.css`, GENERATO: non si modifica a mano. Per cambiare un valore si aggiorna `design-system/tokens.json` e si lancia `npm run tokens`.
- Spaziature: la scala di Tailwind (`p-4` = 16px), che coincide con `space-N` del design system.
- Niente emoji. Icone da `lucide-react`, a tratto.
- Niente numerazioni decorative (01 / 02, P—01, Foto 01, numeri davanti alle voci della navbar).
- Le figure ASCII non hanno mai cornice, bordo o card.
- Testi in italiano, prima persona singolare.

## Migrazione

- Completata: tutte le sezioni, pagina progetto compresa, usano il nuovo design. `src/styles/tokens.css` e i componenti del vecchio design sono stati eliminati.
- La pagina progetto non è nel prototipo: è costruita con le regole del README e i componenti della home. Unica aggiunta fuori dal design system: la variante `back` di `ArrowLink` (freccia ← prima del testo), da riportare in `design-system/components/ArrowLink.md`.

## Comandi

- `npm run dev`, `npm run build`, `npm run lint`
- `npm run tokens`: rigenera `src/styles/theme.css` da `design-system/tokens.json`
