import { LEVELS } from './ramps'

/**
 * Come la sorgente si dispone nel canvas. Ogni layout dà:
 *
 * - threshold → luminosità minima perché una cella diventi un carattere
 * - contrast  → contrasto applicato alla sorgente
 * - cloud     → raggio della nuvola da cui la figura si compone
 * - place     → rettangolo { x, y, w, h } della sorgente, in px CSS
 */

/** Il rettangolo più grande con quel rapporto dentro maxW × maxH. */
function contain(ratio, maxW, maxH) {
  const w = Math.min(maxW, maxH * ratio)
  return { w, h: w / ratio }
}

export const LAYOUTS = {
  /* Appoggiata in basso, centrata: il ritratto */
  photo: {
    threshold: 0.14,
    contrast: 1.12,
    cloud: 0.22,
    place({ width, height }, W, H) {
      const { w, h } = contain(width / height, W * 0.98, H * 0.98)
      return { x: (W - w) / 2, y: H - h, w, h }
    },
  },

  /* Centrata nei due sensi */
  icon: {
    threshold: 0.1,
    contrast: 1,
    cloud: 0.3,
    place({ width, height }, W, H) {
      const { w, h } = contain(width / height, W * 0.96, H * 0.92)
      return { x: (W - w) / 2, y: (H - h) / 2, w, h }
    },
  },

  /* Entra da un lato, con la punta del dito vicino al bordo opposto.
     fit: { side: 'L' | 'R', tip: [x, y] in frazioni della sorgente, fitH: altezza } */
  hand: {
    threshold: 0.2,
    contrast: 1,
    cloud: 0.3,
    place({ width, height }, W, H, { side, tip, fitH = 0.72 }) {
      const h = H * fitH
      const w = (h * width) / height
      const gap = Math.max(8, W * 0.022)
      const tipX = side === 'L' ? W - gap : gap
      return { x: tipX - tip[0] * w, y: H * 0.48 - tip[1] * h, w, h }
    },
  },

  /* Grande, appoggiata in basso: il cavallo.
     fit: { fitH: altezza, cx: centro orizzontale, keep: parte alta della sorgente da tenere } */
  figure: {
    threshold: 0.2,
    contrast: 1,
    cloud: 0.3,
    place({ width, height }, W, H, { fitH = 1, cx = 0.5, keep = 1 }) {
      const { w, h } = contain(width / (height * keep), W * 0.96, H * fitH)
      return { x: W * cx - w / 2, y: H - h, w, h }
    },
  },

  /* Riempie tutto il riquadro, centrata: i campi di sfondo */
  field: {
    threshold: 1 / LEVELS,
    contrast: 1,
    cloud: 0.3,
    place({ width, height }, W, H) {
      const scale = Math.max(W / width, H / height)
      const w = width * scale
      const h = height * scale
      return { x: (W - w) / 2, y: (H - h) / 2, w, h }
    },
  },
}
