import { monoFont } from './glyphs'

/**
 * Le icone della hero, disegnate su un canvas 300 × 210 e poi campionate
 * come qualsiasi altra sorgente.
 *
 * I grigi non si vedono mai sul sito: sono luminosità (da 0 a 1) che il
 * motore traduce in caratteri e colori della rampa.
 */

const WIDTH = 300
const HEIGHT = 210
const WHITE = 1

const tone = (light) => `hsl(0 0% ${light * 100}%)`

/* ---------- forme ---------- */

function rounded(g, x, y, w, h, r) {
  g.beginPath()
  g.roundRect(x, y, w, h, r)
}

function circle(g, x, y, r) {
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
}

function polygon(g, points) {
  g.beginPath()
  points.forEach(([x, y]) => g.lineTo(x, y))
  g.closePath()
}

function fill(g, light) {
  g.fillStyle = tone(light)
  g.fill()
}

function stroke(g, light, width) {
  g.lineWidth = width
  g.strokeStyle = tone(light)
  g.stroke()
}

/** Barre con gli estremi tondi: [x, y, w, h]. */
function bars(g, light, list) {
  list.forEach(([x, y, w, h]) => {
    rounded(g, x, y, w, h, h / 2)
    fill(g, light)
  })
}

/* ---------- icone ---------- */

function drawCode(g) {
  const gradient = g.createLinearGradient(0, 40, 0, 175)
  gradient.addColorStop(0, tone(WHITE))
  gradient.addColorStop(1, tone(0.67))
  g.fillStyle = gradient
  g.font = monoFont(150)
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText('</>', 150, 108)
}

function drawLaptop(g) {
  rounded(g, 72, 24, 156, 110, 10)
  fill(g, 0.18)
  stroke(g, WHITE, 14)
  bars(g, 0.83, [
    [92, 46, 62, 10],
    [106, 66, 78, 10],
    [106, 86, 50, 10],
    [92, 106, 70, 10],
  ])
  bars(g, 0.59, [[168, 46, 38, 10]])
  polygon(g, [[40, 146], [260, 146], [284, 176], [16, 176]])
  fill(g, WHITE)
  bars(g, 0.31, [[126, 146, 48, 8]])
}

function drawSearch(g) {
  const x = 124
  const y = 88
  const r = 56

  const glass = g.createRadialGradient(x - 18, y - 20, 6, x, y, r)
  glass.addColorStop(0, tone(0.45))
  glass.addColorStop(1, tone(0.16))
  circle(g, x, y, r)
  g.fillStyle = glass
  g.fill()
  stroke(g, WHITE, 18)

  g.beginPath()
  g.arc(x, y, 34, 3.55, 4.55)
  stroke(g, 0.9, 8)

  g.save()
  g.translate(x + r * 0.7, y + r * 0.7)
  g.rotate(Math.PI / 4)
  rounded(g, 6, -12, 84, 24, 12)
  fill(g, WHITE)
  g.restore()
}

function drawBezier(g) {
  g.beginPath()
  g.moveTo(56, 162)
  g.lineTo(112, 50)
  g.moveTo(244, 48)
  g.lineTo(188, 160)
  stroke(g, 0.63, 5)

  circle(g, 112, 50, 10)
  fill(g, 0.85)
  circle(g, 188, 160, 10)
  fill(g, 0.85)

  g.beginPath()
  g.moveTo(56, 162)
  g.bezierCurveTo(112, 50, 188, 160, 244, 48)
  stroke(g, WHITE, 14)

  for (const [x, y] of [[56, 162], [244, 48]]) {
    g.fillStyle = tone(WHITE)
    g.fillRect(x - 16, y - 16, 32, 32)
    g.fillStyle = tone(0.12)
    g.fillRect(x - 7, y - 7, 14, 14)
  }
}

function drawBrowser(g) {
  rounded(g, 30, 24, 240, 162, 14)
  fill(g, 0.15)
  g.save()
  g.clip()
  g.fillStyle = tone(0.51)
  g.fillRect(30, 24, 240, 34)
  g.restore()
  rounded(g, 30, 24, 240, 162, 14)
  stroke(g, WHITE, 12)

  for (const x of [54, 74, 94]) {
    circle(g, x, 41, 6)
    fill(g, WHITE)
  }
  bars(g, 0.24, [[118, 33, 130, 16]])
  bars(g, 0.94, [[52, 76, 118, 16]])
  bars(g, 0.63, [
    [52, 102, 90, 9],
    [52, 118, 104, 9],
  ])
  bars(g, WHITE, [[52, 144, 58, 22]])

  rounded(g, 184, 76, 64, 92, 8)
  fill(g, 0.39)
  polygon(g, [[190, 160], [212, 124], [226, 142], [234, 132], [244, 160]])
  fill(g, 0.72)
}

function drawPhone(g) {
  rounded(g, 106, 8, 88, 194, 18)
  fill(g, 0.15)
  stroke(g, WHITE, 12)
  bars(g, WHITE, [[134, 20, 32, 9]])
  circle(g, 150, 56, 14)
  fill(g, 0.8)
  bars(g, 0.66, [
    [122, 82, 56, 8],
    [130, 96, 40, 8],
  ])
  rounded(g, 120, 114, 60, 34, 6)
  fill(g, 0.39)
  bars(g, WHITE, [[124, 166, 52, 16]])
}

function drawCursor(g) {
  g.beginPath()
  g.arc(128, 44, 30, Math.PI * 0.95, Math.PI * 1.55)
  stroke(g, 0.53, 6)
  g.beginPath()
  g.arc(128, 44, 48, Math.PI, Math.PI * 1.5)
  stroke(g, 0.38, 6)
  polygon(g, [[128, 44], [128, 184], [162, 152], [186, 200], [208, 190], [184, 142], [228, 142]])
  fill(g, WHITE)
}

function drawTerminal(g) {
  rounded(g, 30, 24, 240, 162, 14)
  fill(g, 0.13)
  stroke(g, 0.86, 10)
  for (const x of [54, 72, 90]) {
    circle(g, x, 46, 5)
    fill(g, 0.56)
  }
  g.fillStyle = tone(WHITE)
  g.font = monoFont(84)
  g.textAlign = 'left'
  g.textBaseline = 'alphabetic'
  g.fillText('>_', 52, 150)
  bars(g, 0.44, [
    [178, 86, 70, 10],
    [178, 108, 50, 10],
    [178, 130, 62, 10],
  ])
}

function drawDatabase(g) {
  const x = 150
  const rx = 86
  const ry = 22
  const top = 40
  const bottom = 172

  g.fillStyle = tone(0.24)
  g.fillRect(x - rx, top, rx * 2, bottom - top)
  g.beginPath()
  g.ellipse(x, bottom, rx, ry, 0, 0, Math.PI)
  g.fill()

  for (const y of [84, 128, bottom]) {
    g.beginPath()
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI)
    stroke(g, WHITE, 12)
  }
  g.beginPath()
  g.moveTo(x - rx, top)
  g.lineTo(x - rx, bottom)
  g.moveTo(x + rx, top)
  g.lineTo(x + rx, bottom)
  stroke(g, WHITE, 12)

  g.beginPath()
  g.ellipse(x, top, rx, ry, 0, 0, Math.PI * 2)
  fill(g, 0.92)
  stroke(g, WHITE, 12)

  for (const y of [112, 156]) {
    circle(g, x + rx - 26, y, 6)
    fill(g, WHITE)
  }
}

/* Disegnata alla prima richiesta, quando il font è pronto, poi riusata */
function lazyIcon(draw) {
  let canvas = null
  return () => {
    if (!canvas) {
      canvas = document.createElement('canvas')
      canvas.width = WIDTH
      canvas.height = HEIGHT
      const g = canvas.getContext('2d')
      g.lineCap = 'round'
      g.lineJoin = 'round'
      draw(g)
    }
    return canvas
  }
}

/** Sorgenti pronte per <AsciiFigure layout="icon" />. */
export const ASCII_ICONS = [
  drawCode,
  drawLaptop,
  drawSearch,
  drawBezier,
  drawBrowser,
  drawPhone,
  drawCursor,
  drawTerminal,
  drawDatabase,
].map(lazyIcon)
