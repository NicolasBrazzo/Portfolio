import { prefersReducedMotion } from '../motion'
import { fontLoaded, fontReady, getGlyphs } from './glyphs'
import { LAYOUTS } from './layouts'
import { joinLoop, leaveLoop, pointerNear, STEP } from './loop'
import { LEVELS } from './ramps'
import { sampleSource, sourceSize } from './sample'

const TAU = Math.PI * 2
const MAX_DPR = 2

/* Molla verso il punto d'arrivo nelle tre fasi, attrito, spinta del mouse */
const PULL = { drift: 0.008, cloud: 0.016, home: 0.05 }
const FRICTION = 0.84
const PUSH = 1.4
const FADE_IN = 0.05

/* Particelle in più dopo un cambio di sorgente: escono e svaniscono */
const DYING = { pull: 0.01, friction: 0.88, fade: 0.035 }

/* Sotto questo scarto, in px, una particella è ferma */
const REST = 0.05

/* Tempo oltre ogni fase: tutte le particelle puntano al loro posto */
const SETTLED = Infinity

const spread = (size) => (Math.random() - 0.5) * size

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const item = list[i]
    list[i] = list[j]
    list[j] = item
  }
  return list
}

async function loadImage(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}

/**
 * Disegna una figura ASCII su un canvas e la tiene aggiornata quando
 * cambiano dimensioni o sorgente.
 *
 * Le particelle arrivano al loro posto in quattro modi:
 * - intro  → sparse, poi una nuvola, poi la figura
 * - morph  → dalla figura precedente a quella nuova
 * - resize → dirette, dopo un cambio di dimensioni
 * - static → già al loro posto. È l'unico usato con motion "static" e con
 *            prefers-reduced-motion: si disegna una volta, senza loop.
 *
 * @param {HTMLCanvasElement} canvas dimensionato dal CSS
 * @param {object} options vedi le props di <AsciiFigure />
 * @returns {{ setSource: Function, destroy: Function }}
 */
export function createAsciiFigure(
  canvas,
  { ramp = 'main', layout = 'photo', step = 5, motion = 'static', radius = 0, delay = 0, fit = {} } = {},
) {
  const ctx = canvas.getContext('2d')
  const live = motion === 'live' && !prefersReducedMotion()
  const { place, threshold, contrast, cloud } = LAYOUTS[layout]

  let width = 0
  let height = 0
  let dpr = 1
  let source = null
  let request = 0
  let destroyed = false

  let particles = []
  let buckets = []
  let dying = []
  let clock = SETTLED
  let started = false
  let resting = false

  /* ---------- particelle ---------- */

  function build(requestedMode) {
    if (!source || width < 2 || height < 2) return
    const mode = live ? requestedMode : 'static'

    const box = place(sourceSize(source), width, height, fit)
    const cells = sampleSource(source, box, { step, threshold, contrast, keep: fit.keep, width, height })

    const cx = width / 2
    const cy = box.y + box.h * 0.42
    const reach = Math.hypot(box.w, box.h) * 0.6
    const cloudRadius = Math.min(box.w, box.h) * cloud

    /* Le particelle esistenti si riusano mescolate: il morph non ha una direzione */
    const old = shuffle(particles)

    particles = cells.map((cell, i) => {
      const p = old[i] ?? { x: cx + spread(width * 0.5), y: cy + spread(height * 0.5), vx: 0, vy: 0, alpha: 0 }
      const angle = Math.random() * TAU
      const distance = Math.random() ** 0.55 * cloudRadius
      const fromCenter = Math.hypot(cell.x - cx, cell.y - cy) / reach

      p.homeX = cell.x
      p.homeY = cell.y
      p.level = cell.level
      p.driftX = Math.random() * width
      p.driftY = Math.random() * height
      p.cloudX = cx + Math.cos(angle) * distance
      p.cloudY = cy + Math.sin(angle) * distance * 1.1
      p.seed = Math.random() * 1000
      /* Secondi a cui finiscono deriva e nuvola: il centro si compone per primo */
      p.driftEnd = mode === 'intro' ? 0.6 + Math.random() * 0.7 : 0
      p.cloudEnd =
        mode === 'intro'
          ? 2.1 + fromCenter * 1.4 + Math.random() * 0.5
          : 0.3 + fromCenter * 0.55 + Math.random() * 0.35
      return p
    })

    old.slice(cells.length).forEach((p) => {
      const angle = Math.random() * TAU
      p.exitX = cx + Math.cos(angle) * width * 0.7
      p.exitY = cy + Math.sin(angle) * height * 0.7
      dying.push(p)
    })

    buckets = Array.from({ length: LEVELS }, () => [])
    particles.forEach((p) => buckets[p.level].push(p))

    enter(mode)
    resting = false
    started = true
    draw()
  }

  function enter(mode) {
    if (mode === 'static') {
      particles.forEach((p) => Object.assign(p, { x: p.homeX, y: p.homeY, vx: 0, vy: 0, alpha: 1 }))
      dying = []
      clock = SETTLED
    } else if (mode === 'intro') {
      particles.forEach((p) => Object.assign(p, { x: p.driftX, y: p.driftY, vx: 0, vy: 0, alpha: 0 }))
      clock = -delay / 1000
    } else if (mode === 'morph') {
      particles.forEach((p) => {
        p.vx += spread(5)
        p.vy += spread(5)
      })
      clock = 0
    } else {
      clock = SETTLED
    }
  }

  /* ---------- fisica ---------- */

  /** Un passo da 1/60 di secondo. Ritorna true se qualcosa si muove ancora. */
  function advance(mouse) {
    clock += STEP
    let moving = dying.length > 0

    for (const p of particles) {
      let targetX = p.homeX
      let targetY = p.homeY
      let pull = PULL.home

      if (clock < p.driftEnd) {
        targetX = p.driftX + Math.sin(clock * 0.6 + p.seed) * 14
        targetY = p.driftY + Math.cos(clock * 0.5 + p.seed) * 14
        pull = PULL.drift
      } else if (clock < p.cloudEnd) {
        const turn = clock * 0.9 + p.seed
        targetX = p.cloudX + Math.cos(turn) * 10
        targetY = p.cloudY + Math.sin(turn * 1.3) * 10
        pull = PULL.cloud
      }

      p.vx += (targetX - p.x) * pull
      p.vy += (targetY - p.y) * pull

      if (mouse) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const squared = dx * dx + dy * dy
        if (squared < radius * radius) {
          const distance = Math.sqrt(squared) || 1
          const push = (1 - distance / radius) ** 2 * PUSH
          p.vx += (dx / distance) * push
          p.vy += (dy / distance) * push
        }
      }

      p.vx *= FRICTION
      p.vy *= FRICTION
      p.x += p.vx
      p.y += p.vy
      if (p.alpha < 1) p.alpha = Math.min(1, p.alpha + FADE_IN)

      moving ||=
        clock < p.cloudEnd ||
        p.alpha < 1 ||
        Math.abs(p.x - p.homeX) + Math.abs(p.y - p.homeY) + Math.abs(p.vx) + Math.abs(p.vy) > REST
    }

    if (dying.length > 0) {
      for (const p of dying) {
        p.vx = (p.vx + (p.exitX - p.x) * DYING.pull) * DYING.friction
        p.vy = (p.vy + (p.exitY - p.y) * DYING.pull) * DYING.friction
        p.x += p.vx
        p.y += p.vy
        p.alpha -= DYING.fade
      }
      dying = dying.filter((p) => p.alpha > 0)
    }

    return moving
  }

  function update(steps) {
    const mouse = pointerNear(canvas, radius)
    if (resting && !mouse) return

    let moving = false
    for (let i = 0; i < steps; i++) moving = advance(mouse)
    resting = !moving && !mouse
    draw()
  }

  /* ---------- disegno ---------- */

  function draw() {
    if (!started) return
    const glyphs = getGlyphs(ramp, step, dpr)
    const full = step * 0.84
    const far = step * 40

    ctx.clearRect(0, 0, width, height)

    buckets.forEach((bucket, level) => {
      const glyph = glyphs[level]
      for (const p of bucket) {
        /* Lontano dal suo posto il carattere è un puntino, avvicinandosi cresce */
        const distance = Math.abs(p.x - p.homeX) + Math.abs(p.y - p.homeY)
        const closeness = Math.max(0, 1 - distance / far)
        const size = (1 + (full - 1) * closeness * closeness) * 1.6
        ctx.globalAlpha = p.alpha
        ctx.drawImage(glyph, p.x - size / 2, p.y - size / 2, size, size)
      }
    })

    const size = step * 0.9
    for (const p of dying) {
      ctx.globalAlpha = p.alpha
      ctx.drawImage(glyphs[p.level], p.x - size / 2, p.y - size / 2, size, size)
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
    /* Cambiare le dimensioni svuota il canvas e azzera la trasformazione */
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    build(started ? 'resize' : 'intro')
  }

  const sizeObserver = new ResizeObserver(resize)
  sizeObserver.observe(canvas)

  /* Fuori dallo schermo la figura esce dal loop: il suo tempo si ferma e poi riprende */
  let viewObserver = null
  if (live) {
    viewObserver = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1).isIntersecting) joinLoop(update)
        else leaveLoop(update)
      },
      { rootMargin: '40px' },
    )
    viewObserver.observe(canvas)
  }

  /* Se il font arriva dopo il primo disegno, la figura va ridisegnata coi glifi giusti */
  fontLoaded().then(() => {
    if (!destroyed) draw()
  })

  return {
    /** URL di un'immagine, oppure funzione che restituisce un canvas. */
    async setSource(next) {
      const current = ++request
      try {
        const [image] = await Promise.all([typeof next === 'string' ? loadImage(next) : null, fontReady()])
        /* Nel frattempo la figura può essere stata distrutta o aver cambiato sorgente */
        if (destroyed || current !== request) return
        source = image ?? next()
        build(started ? 'morph' : 'intro')
      } catch (error) {
        if (!destroyed) console.error('Figura ASCII: sorgente non caricata', error)
      }
    },

    destroy() {
      destroyed = true
      sizeObserver.disconnect()
      viewObserver?.disconnect()
      leaveLoop(update)
    },
  }
}
