import { prefersReducedMotion } from '../motion'
import { getGlyphs } from './glyphs'
import { LAYOUTS } from './layouts'
import { joinLoop, leaveLoop, STEP } from './loop'
import { loadImage, sourceSize } from './sample'

const MAX_DPR = 2

/* Passo dei glifi della polvere, in px: più piccoli di quelli del ritratto */
const GLYPH_STEP = 6
const GLYPH_SIZE = GLYPH_STEP * 1.3

/* Lato delle celle in cui si cerca il contorno, in px */
const CELL = 4
/* Alfa sopra cui una cella è parte della figura */
const SOLID = 0.5

/* Livelli medi della rampa: i più bassi sul fondo notte non si vedono */
const LEVEL_MIN = 6
const LEVEL_MAX = 12

/* Opacità massima: la polvere non deve contendere la scena a nome e ruolo */
const MAX_ALPHA = 0.6
/* Secondi per comparire */
const FADE_IN = 0.35
/* Quanto si allontana prima di spegnersi, in frazioni dell'altezza della figura */
const REACH = { min: 0.11, max: 0.24 }

/* Velocità in px per passo da 1/60 di secondo */
const OUT = { min: 0.12, max: 0.32 }
const RISE = { min: 0.08, max: 0.26 }
const WOBBLE = 0.12

/* Dopo il ritardo iniziale le particelle nascono sparse in questo tempo, in secondi */
const BIRTH_SPREAD = 4.5
/* Dopo un ridimensionamento ripartono prima */
const REBIRTH_SPREAD = 1.5

const between = ({ min, max }) => min + Math.random() * (max - min)

/**
 * Le celle di contorno della sorgente dentro `box`: piene, con almeno un
 * vicino trasparente dentro l'immagine. Il bordo dell'immagine non conta,
 * così il taglio in basso della foto non diventa contorno.
 * Ogni punto porta la normale verso l'esterno.
 */
function findContour(source, box) {
  const { width, height } = sourceSize(source)
  const cols = Math.max(3, Math.floor(box.w / CELL))
  const rows = Math.max(3, Math.floor(box.h / CELL))

  const grid = document.createElement('canvas')
  grid.width = cols
  grid.height = rows
  const ctx = grid.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(source, 0, 0, width, height, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)

  /* Fuori dalla griglia vale la cella stessa: il bordo non crea gradiente */
  const alpha = (col, row, fallback) =>
    col < 0 || row < 0 || col >= cols || row >= rows ? fallback : data[(row * cols + col) * 4 + 3] / 255

  const points = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const self = alpha(col, row, 0)
      if (self < SOLID) continue

      const left = alpha(col - 1, row, self)
      const right = alpha(col + 1, row, self)
      const up = alpha(col, row - 1, self)
      const down = alpha(col, row + 1, self)
      if (Math.min(left, right, up, down) >= SOLID) continue

      /* L'alfa cresce verso l'interno: l'esterno è dalla parte opposta */
      const nx = left - right
      const ny = up - down
      const length = Math.hypot(nx, ny)
      if (length === 0) continue

      points.push({
        x: box.x + (col + 0.5) * (box.w / cols),
        y: box.y + (row + 0.5) * (box.h / rows),
        nx: nx / length,
        ny: ny / length,
      })
    }
  }
  return points
}

/**
 * Polvere di caratteri che si stacca dal contorno di una figura: nasce sul
 * bordo, sale, si allontana e si spegne. Non reagisce al mouse.
 *
 * Il canvas può essere più grande della figura: `anchor` è l'elemento in
 * cui la figura è impaginata con `layout`, e il contorno si calcola lì.
 *
 * Gira solo mentre il canvas è visibile: un canvas con display: none non
 * entra mai nel loop. Con prefers-reduced-motion non parte.
 *
 * @param {HTMLCanvasElement} canvas dimensionato dal CSS
 * @param {object} options
 * @param {HTMLElement} options.anchor contenitore della figura
 * @param {number} [options.count] particelle
 * @param {string} [options.layout] layout della figura, vedi layouts.js
 * @param {number} [options.delay] attesa in ms prima delle prime particelle
 * @returns {{ setSource: Function, destroy: Function }}
 */
export function createAsciiDust(canvas, { anchor, count = 250, layout = 'photo', delay = 0 } = {}) {
  if (prefersReducedMotion()) return { setSource() {}, destroy() {} }

  const ctx = canvas.getContext('2d')
  const { place } = LAYOUTS[layout]

  let width = 0
  let height = 0
  let dpr = 1
  let source = null
  let request = 0
  let destroyed = false
  let contour = []
  let figureHeight = 0
  let started = false

  const particles = Array.from({ length: count }, () => ({
    x: 0,
    y: 0,
    originX: 0,
    originY: 0,
    vx: 0,
    vy: 0,
    reach: 1,
    level: 0,
    age: 0,
    wait: 0,
    seed: 0,
  }))

  /* ---------- particelle ---------- */

  function spawn(p) {
    const point = contour[Math.floor(Math.random() * contour.length)]
    const out = between(OUT)
    p.x = p.originX = point.x
    p.y = p.originY = point.y
    p.vx = point.nx * out
    p.vy = point.ny * out - between(RISE)
    p.reach = figureHeight * between(REACH)
    p.level = LEVEL_MIN + Math.floor(Math.random() * (LEVEL_MAX - LEVEL_MIN + 1))
    p.age = 0
    p.seed = Math.random() * 1000
  }

  function build() {
    if (!source || width < 2 || height < 2) return
    const area = anchor.getBoundingClientRect()
    const own = canvas.getBoundingClientRect()
    const box = place(sourceSize(source), area.width, area.height, {})
    box.x += area.left - own.left
    box.y += area.top - own.top

    contour = findContour(source, box)
    figureHeight = box.h
    if (contour.length === 0) return

    /* La prima volta aspettano la figura, dopo un resize ripartono subito */
    const wait = started ? 0 : delay / 1000
    const spread = started ? REBIRTH_SPREAD : BIRTH_SPREAD
    particles.forEach((p) => {
      spawn(p)
      p.wait = wait + Math.random() * spread
    })
    started = true
    draw()
  }

  /* ---------- fisica ---------- */

  function advance() {
    for (const p of particles) {
      if (p.wait > 0) {
        p.wait -= STEP
        continue
      }
      p.age += STEP
      p.x += p.vx + Math.sin(p.age * 1.4 + p.seed) * WOBBLE
      p.y += p.vy
      if (Math.hypot(p.x - p.originX, p.y - p.originY) >= p.reach) spawn(p)
    }
  }

  function update(steps) {
    if (!started) return
    for (let i = 0; i < steps; i++) advance()
    draw()
  }

  /* ---------- disegno ---------- */

  function draw() {
    ctx.clearRect(0, 0, width, height)
    if (!started) return
    const glyphs = getGlyphs('main', GLYPH_STEP, dpr)
    const half = GLYPH_SIZE / 2

    for (const p of particles) {
      if (p.wait > 0) continue
      /* Allontanandosi si spegne: meno opaca e con un carattere più tenue */
      const travelled = Math.min(1, Math.hypot(p.x - p.originX, p.y - p.originY) / p.reach)
      const fade = (1 - travelled) ** 1.5
      const alpha = MAX_ALPHA * Math.min(1, p.age / FADE_IN) * fade
      if (alpha <= 0.01) continue
      ctx.globalAlpha = alpha
      ctx.drawImage(glyphs[Math.round(p.level * (1 - travelled * 0.7))], p.x - half, p.y - half, GLYPH_SIZE, GLYPH_SIZE)
    }
    ctx.globalAlpha = 1
  }

  /* ---------- dimensioni e visibilità ---------- */

  function resize() {
    const nextWidth = canvas.clientWidth
    const nextHeight = canvas.clientHeight
    const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
    if (nextWidth === width && nextHeight === height && nextDpr === dpr) return

    width = nextWidth
    height = nextHeight
    dpr = nextDpr
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    build()
  }

  /* Osserva anche il contenitore della figura: può cambiare senza il canvas */
  const sizeObserver = new ResizeObserver(resize)
  sizeObserver.observe(canvas)
  if (anchor !== canvas) sizeObserver.observe(anchor)

  /* Fuori dallo schermo esce dal loop e il suo tempo si ferma */
  const viewObserver = new IntersectionObserver((entries) => {
    if (entries.at(-1).isIntersecting) joinLoop(update)
    else leaveLoop(update)
  })
  viewObserver.observe(canvas)

  return {
    /** URL di un'immagine, oppure funzione che restituisce un canvas. */
    async setSource(next) {
      const current = ++request
      try {
        const image = typeof next === 'string' ? await loadImage(next) : next()
        if (destroyed || current !== request) return
        source = image
        started = false
        build()
      } catch (error) {
        if (!destroyed) console.error('Polvere ASCII: sorgente non caricata', error)
      }
    },

    destroy() {
      destroyed = true
      sizeObserver.disconnect()
      viewObserver.disconnect()
      leaveLoop(update)
    },
  }
}
