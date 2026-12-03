/**
 * La strada di "Chi sono": le coordinate del disegno, in px dentro la
 * scena. Le due versioni hanno gli stessi nodi in orizzontale e cambiano
 * solo in altezza: quella bassa serve alle finestre dei portatili.
 *
 * Qui si scelgono solo le altezze dei nodi e le foto. La posizione dei
 * capitoli si calcola dalla strada, così la linea non attraversa il testo.
 */

const WIDTH = 3820
const START_X = 520
const FIRST_NODE_X = 640
const NODE_STEP = 440
const END_X = 3760

/* Il capitolo è largo 340px (w-85) e parte un po' prima del suo nodo */
const CHAPTER_WIDTH = 340
const CHAPTER_INSET = 18

/* Distanza tra la strada e il testo */
const GAP = 28

/* Se il testo è più lontano di così dal nodo, li unisce un trattino */
const TICK_FROM = 40
const TICK_TEXT_GAP = 8
const TICK_NODE_GAP = 18

/* I primi quattro capitoli stanno sopra la strada, gli altri sotto */
const ABOVE = 4

/** Altezza della strada in un punto qualsiasi. */
function roadY(points, x) {
  const i = points.findIndex(([px]) => px >= x)
  const [x1, y1] = points[i - 1]
  const [x2, y2] = points[i]
  return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)
}

function placeStop(points, height, x, y, above) {
  const left = x - CHAPTER_INSET
  if (!above) return { x, y, chapter: { left, top: y + GAP }, tick: null }

  /* Tra un nodo e l'altro la strada è dritta: basta guardare i due estremi */
  const edge = Math.min(y, roadY(points, left + CHAPTER_WIDTH)) - GAP
  const tick = y - edge > TICK_FROM ? { from: edge + TICK_TEXT_GAP, to: y - TICK_NODE_GAP } : null
  return { x, y, chapter: { left, bottom: height - edge }, tick }
}

/** Lunghezza del tracciato dall'inizio fino al punto di indice `to`. */
function pathLength(points, to = points.length - 1) {
  let length = 0
  for (let i = 1; i <= to; i++) {
    const [x1, y1] = points[i - 1]
    const [x2, y2] = points[i]
    length += Math.hypot(x2 - x1, y2 - y1)
  }
  return length
}

function buildRoad({ height, startY, nodes, endY, photos, ...rest }) {
  const xs = nodes.map((_, i) => FIRST_NODE_X + i * NODE_STEP)
  const points = [[START_X, startY], ...nodes.map((y, i) => [xs[i], y]), [END_X, endY]]

  return {
    ...rest,
    width: WIDTH,
    height,
    points: points.join(' '),
    /* Quota di linea, sulla lunghezza totale, che arriva al primo nodo */
    firstStop: pathLength(points, 1) / pathLength(points),
    stops: nodes.map((y, i) => {
      const stop = placeStop(points, height, xs[i], y, i < ABOVE)
      if (!photos[i]) return stop
      const { dx, ...box } = photos[i]
      return { ...stop, photo: { left: xs[i] + dx, ...box } }
    }),
  }
}

/**
 * - minWindow → altezza minima della finestra per usare la versione
 * - introTop  → distanza dell'introduzione dall'alto
 * - nodes     → altezza di ogni nodo, dall'alto. Uno per capitolo
 * - photos    → una per capitolo, o null. `dx` è la distanza dal nodo
 */
export const ROADS = {
  full: buildRoad({
    minWindow: 750,
    height: 620,
    introTop: 70,
    startY: 590,
    nodes: [502, 550, 426, 358, 416, 214, 104],
    endY: 40,
    photos: [
      { dx: 30, top: 30, width: 200, height: 240 },
      { dx: 30, top: 40, width: 280, height: 180 },
      null,
      { dx: 60, top: 450, width: 300, height: 170 },
      { dx: -20, top: 20, width: 260, height: 190 },
      { dx: 10, top: 432, width: 290, height: 180 },
      null,
    ],
  }),
  compact: buildRoad({
    minWindow: 590,
    height: 470,
    introTop: 16,
    startY: 458,
    nodes: [396, 428, 344, 250, 274, 132, 66],
    endY: 16,
    photos: [
      { dx: 30, top: 8, width: 160, height: 190 },
      { dx: 30, top: 8, width: 250, height: 160 },
      null,
      { dx: 60, top: 304, width: 270, height: 160 },
      { dx: -20, top: 8, width: 220, height: 160 },
      { dx: 10, top: 326, width: 230, height: 140 },
      null,
    ],
  }),
}
