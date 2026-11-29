// Genera src/styles/theme.css da design-system/tokens.json.
// Uso: npm run tokens
//
// Il design system è la fonte: qui non si scrivono valori, si traducono.
// L'unica cosa che lo script aggiunge è la versione fluida (clamp) degli
// stili di testo grandi, perché tokens.json dà solo la misura massima a 1440px.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const tokens = JSON.parse(readFileSync(resolve(root, 'design-system/tokens.json'), 'utf8'))

// Minimo e pendenza dei titoli, presi dal prototipo (design-system/prototype/Main.dc.html).
// Il massimo resta quello di tokens.json.
const FLUID = {
  'display-xl': ['64px', '24vw'], // la hero lo adatta comunque alla larghezza con useFitText
  'display-backdrop': ['40px', '9.4vw'], // idem
  display: ['46px', '7.6vw'],
  numeral: ['64px', '5.6vw'],
  title: ['40px', '4.4vw'],
  name: ['22px', '2.9vw'],
  claim: ['26px', '2.7vw'],
  heading: ['24px', '2vw'],
  list: ['22px', '2.1vw'],
  'mono-display': ['22px', '2.1vw'],
}

const px = (v) => (typeof v === 'number' ? `${v}px` : v)
const lines = []
const out = (s = '') => lines.push(s)

out('/* GENERATO da scripts/tokens-to-theme.mjs a partire da design-system/tokens.json.')
out('   Non modificarlo a mano: cambia il token e lancia `npm run tokens`. */')
out()
out('@theme static {')

// Colori: palette chiusa, solo i token del design system.
out('  --color-*: initial;')
for (const t of tokens.color.tokens) out(`  --color-${t.name}: ${t.value};`)
out()

// Famiglie
out('  --font-*: initial;')
for (const [key, stack] of Object.entries(tokens.type.families)) out(`  --font-${key}: ${stack};`)
out()

// Stili di testo: si aggiungono agli xs…9xl di Tailwind, che shadcn usa.
for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    const fluid = FLUID[s.name]
    const size = fluid ? `clamp(${fluid[0]}, ${fluid[1]}, ${px(s.fontSize)})` : px(s.fontSize)
    out(`  --text-${s.name}: ${size};`)
    if (s.lineHeight != null) out(`  --text-${s.name}--line-height: ${px(s.lineHeight)};`)
    if (s.letterSpacing != null) out(`  --text-${s.name}--letter-spacing: ${s.letterSpacing};`)
    if (s.fontWeight != null) out(`  --text-${s.name}--font-weight: ${s.fontWeight};`)
  }
}
out()

// Spaziatura: la scala di default di Tailwind (multipli di 4px) coincide con space-N.
// Qui la si fissa a 4px, così p-4 = 16px = space-4 anche se cambia il font-size radice.
out('  --spacing: 4px;')
out()

// Raggi: stessi nomi di Tailwind, valori del design system.
out('  --radius-*: initial;')
for (const t of tokens.radius.tokens) out(`  --${t.name}: ${px(t.value)};`)
out()

// Ombre: shadow-frame, shadow-button… (il nome del token porta già il prefisso).
out('  --shadow-*: initial;')
for (const t of tokens.shadow.tokens) {
  const name = t.name.startsWith('shadow-') ? t.name : `shadow-${t.name}`
  out(`  --${name}: ${t.value};`)
}
out()

// Layout
const layout = Object.fromEntries(tokens.layout.tokens.map((t) => [t.name, t.value]))
out(`  --container-page: ${layout['page-max']};`)
out(`  --container-content: ${layout['content-max']};`)
out(`  --container-measure: ${layout['measure']};`)
out(`  --spacing-gutter: ${layout['gutter']};`)
out('  --breakpoint-*: initial;')
out('  --breakpoint-sm: 520px;')
out(`  --breakpoint-md: ${layout['breakpoint']};`)
out('  --breakpoint-lg: 1240px;')
out('  --breakpoint-xl: 1440px;')
out()

// Movimento: i valori del README (Movimento), che tokens.json non può contenere.
out('  --ease-frame: cubic-bezier(0.2, 0.7, 0.2, 1);')
out('  --animate-sweep: sweep 16s ease-in-out infinite alternate;')
out('  --animate-spark: spark 3.2s ease-in-out infinite;')
out('  @keyframes sweep { from { background-position: -8% 0, 0 0; } to { background-position: 108% 0, 0 0; } }')
out('  @keyframes spark { 0%, 100% { transform: scale(0.8); opacity: 0.7; } 50% { transform: scale(1.3); opacity: 1; } }')
out('}')
out()

writeFileSync(resolve(root, 'src/styles/theme.css'), lines.join('\n'))
console.log('src/styles/theme.css aggiornato da design-system/tokens.json')
