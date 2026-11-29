/**
 * Il campo segnale: un disco con onde che partono dal centro. Si disegna
 * su un canvas, un pixel per ogni carattere, e poi si campiona come
 * qualsiasi altra sorgente.
 *
 * I grigi non si vedono mai sul sito: sono luminosità (da 0 a 1) che il
 * motore traduce in caratteri e colori della rampa.
 */

/* Pixel per lato: i caratteri che entrano in 760px con passo 13 */
const SIZE = 58

/* L'istante a cui sono ferme le onde, in secondi */
const TIME = 6

/** Luminosità di una cella. `dx` e `dy` vanno da -1 a 1 dal centro al bordo. */
function brightness(col, row, dx, dy) {
  const distance = Math.hypot(dx, dy)
  if (distance > 1) return 0

  const ripple = 0.5 + 0.5 * Math.sin(distance * 15 - TIME * 1.6)
  const wave = 0.5 + 0.5 * Math.sin(dx * 5.2 + TIME * 0.6) * Math.cos(dy * 4.3 - TIME * 0.45)
  /* Un numero diverso per ogni cella, ma sempre lo stesso */
  const noise = ((col * 73856093) ^ (row * 19349663)) & 1023
  const flicker = 0.5 + 0.5 * Math.sin(TIME * 2.4 + noise * 0.06)

  return (0.42 * ripple + 0.36 * wave + 0.22 * flicker) * (1 - distance ** 3 * 0.9)
}

function drawSignal() {
  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(SIZE, SIZE)

  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      const dx = ((col + 0.5) / SIZE) * 2 - 1
      const dy = ((row + 0.5) / SIZE) * 2 - 1
      const light = brightness(col, row, dx, dy) * 255
      image.data.set([light, light, light, 255], (row * SIZE + col) * 4)
    }
  }

  ctx.putImageData(image, 0, 0)
  return canvas
}

let signal = null

/** Sorgente pronta per <AsciiFigure layout="field" />, disegnata una volta sola. */
export function ASCII_SIGNAL() {
  signal ??= drawSignal()
  return signal
}
