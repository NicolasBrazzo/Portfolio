/**
 * Le quattro rampe del design system. Ogni rampa è una scala di caratteri,
 * dal più scuro al più chiaro, colorata tra due token del tema.
 *
 * - main     → persone, oggetti, icone
 * - code     → ciò che è macchina (la mano robot)
 * - human    → il gesto del designer (la mano umana)
 * - backdrop → figure grandi dietro il testo (il cavallo)
 */

/** Livelli di luminosità: uno per ogni carattere della rampa. */
export const LEVELS = 16

const STANDARD_CHARS = '.,:;-~=+*ox%#&$@'
const CODE_CHARS = '.:-=+<>/{}[]10#@'

const RAMPS = {
  main: { chars: STANDARD_CHARS, low: '--color-ascii-low', high: '--color-ascii-high' },
  code: { chars: CODE_CHARS, low: '--color-code-low', high: '--color-code-high' },
  human: { chars: STANDARD_CHARS, low: '--color-human-low', high: '--color-human-high' },
  backdrop: { chars: STANDARD_CHARS, low: '--color-backdrop-low', high: '--color-backdrop-high' },
}

/** Esponente della sfumatura tra il colore scuro e quello chiaro. */
const CURVE = 0.8

/* Il canvas restituisce sempre i colori opachi come #rrggbb, qualunque sia
   il formato del token dopo la build. */
function toRgb(ctx, value) {
  ctx.fillStyle = value
  return [1, 3, 5].map((start) => parseInt(ctx.fillStyle.slice(start, start + 2), 16))
}

/** Legge la rampa dal tema: una coppia { char, color } per livello. */
export function readRamp(name) {
  const { chars, low, high } = RAMPS[name]
  const theme = getComputedStyle(document.documentElement)
  const ctx = document.createElement('canvas').getContext('2d')
  const from = toRgb(ctx, theme.getPropertyValue(low).trim())
  const to = toRgb(ctx, theme.getPropertyValue(high).trim())

  return Array.from({ length: LEVELS }, (_, level) => {
    const mix = ((level + 0.5) / LEVELS) ** CURVE
    const channels = from.map((start, i) => Math.round(start + (to[i] - start) * mix))
    return { char: chars[level], color: `rgb(${channels.join(' ')})` }
  })
}
