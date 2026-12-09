# Portfolio — Nicolas Brazzo

Il mio portfolio personale: progetti, stack, percorso e contatti in una sola
pagina, più una pagina di dettaglio per ogni progetto. Una notte quasi nera,
una luce lavanda e figure disegnate con caratteri ASCII, il punto d'incontro
tra design e codice.

**Live** → [brzportfolio.vercel.app](https://brzportfolio.vercel.app)

---

## Stack

| | |
|---|---|
| **Framework** | React 19 + Vite, JavaScript |
| **Routing** | React Router |
| **Stile** | Tailwind CSS v4, con il tema generato dai token del design system |
| **Animazioni** | GSAP (ScrollTrigger) e Lenis per lo scroll fluido |
| **Figure ASCII** | Motore su canvas scritto da me, in `src/lib/ascii` |
| **Font** | Inter Tight e JetBrains Mono, self-hosted con Fontsource |
| **Icone** | Lucide |
| **Modulo contatti** | Formspree |
| **Statistiche** | Vercel Web Analytics, senza cookie |
| **Deploy** | Vercel |

---

## Pagine

- `/`: hero con il ritratto ASCII, claim, progetti, stack, chi sono, contatti.
- `/projects/:id`: il dettaglio di un progetto. I vecchi link `/case-studies/:id`
  vengono reindirizzati qui.
- `/privacy`: la privacy policy.

---

## Struttura

```
design-system/      # regole, token e prototipo: copia degli artifact, non si modifica qui
scripts/            # tokens-to-theme.mjs: genera il tema dai token
src/
├── pages/          # Home, ProjectDetail, Privacy
├── components/
│   ├── layout/     # navbar, footer, cornice delle pagine, scroll fluido
│   ├── sections/   # le sezioni di ogni pagina (home/, project/)
│   └── ui/         # componenti riutilizzabili, senza contenuti
├── data/           # testi e contenuti: il copy si cambia da qui
├── constants/      # configurazione del sito (nav, contatti, social)
├── hooks/          # modulo contatti, parallasse, scroll orizzontale, testo che si decodifica
├── lib/            # motore ASCII, gsap, scroll, invio del modulo
├── styles/         # theme.css (generato) e font
└── assets/         # immagini dei progetti, sorgenti delle figure ASCII, CV
```

---

## Design system

Le regole stanno in `design-system/README.md` e i valori in
`design-system/tokens.json`. Il tema di Tailwind (`src/styles/theme.css`) è
generato da quei token: non si modifica a mano. Per cambiare un colore o una
spaziatura si aggiorna `tokens.json` e si lancia `npm run tokens`.

Nel codice colori, font, spaziature e ombre arrivano solo dai token, tramite
le classi di Tailwind (`bg-ground`, `text-ink-soft`, `shadow-frame`).

---

## Avvio in locale

```bash
git clone https://github.com/NicolasBrazzo/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Il sito parte su `http://localhost:5173`.

| Comando | Descrizione |
|---|---|
| `npm run dev` | Server di sviluppo con HMR |
| `npm run build` | Build di produzione in `dist/` |
| `npm run preview` | Anteprima locale della build |
| `npm run lint` | Controllo ESLint |
| `npm run tokens` | Rigenera `src/styles/theme.css` da `design-system/tokens.json` |

---

## Stato

Il nuovo design è completo in tutte le pagine. Mancano ancora le foto della
sezione "chi sono" e l'anteprima del progetto Design XRAY: al loro posto ci
sono dei segnaposto.

---

## Contatti

[Portfolio](https://brzportfolio.vercel.app) ·
[LinkedIn](https://www.linkedin.com/in/nicolas-brazzo-a91509286/) ·
nicolasbrazzo8@gmail.com
