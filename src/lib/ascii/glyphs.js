import { readRamp } from './ramps'

/**
 * Glifi pre-disegnati in canvas piccoli: copiarli con drawImage è molto
 * più veloce che chiamare fillText per ogni carattere a ogni frame.
 */

/* Tra i pesi caricati in fonts.css */
const FONT_WEIGHT = 700
const FONT_TIMEOUT = 1500

const cache = new Map()
let fontLoad = null

/** Valore per ctx.font, con la famiglia mono del tema. */
export function monoFont(size) {
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim()
  return `${FONT_WEIGHT} ${size}px ${family}`
}

/**
 * Si risolve quando il font mono è arrivato, anche tardi. Il canvas non
 * aspetta i font: senza, i glifi resterebbero nel font di riserva.
 */
export function fontLoaded() {
  fontLoad ??= document.fonts
    .load(monoFont(16))
    .catch(() => {}) // se il download fallisce resta il font di riserva
    .then(() => cache.clear())
  return fontLoad
}

/** Come fontLoaded, ma non trattiene il disegno oltre FONT_TIMEOUT. */
export function fontReady() {
  return Promise.race([fontLoaded(), new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT))])
}

/** Un canvas per livello. Le figure con stessa rampa, passo e dpr li condividono. */
export function getGlyphs(ramp, step, dpr) {
  const key = `${ramp}|${step}|${dpr}`
  if (cache.has(key)) return cache.get(key)

  const size = Math.ceil(step * 1.4 * dpr)
  const font = monoFont(size)
  const glyphs = readRamp(ramp).map(({ char, color }) => {
    const glyph = document.createElement('canvas')
    glyph.width = size
    glyph.height = size
    const ctx = glyph.getContext('2d')
    ctx.fillStyle = color
    ctx.font = font
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(char, size / 2, size * 0.54)
    return glyph
  })

  cache.set(key, glyphs)
  return glyphs
}
