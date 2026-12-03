import { LEVELS } from './ramps'

/** Dimensioni vere della sorgente, immagine o canvas. */
export const sourceSize = (source) => ({
  width: source.naturalWidth ?? source.width,
  height: source.naturalHeight ?? source.height,
})

/** Un'immagine già decodificata, pronta da disegnare su un canvas. */
export async function loadImage(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}

/**
 * Riduce la sorgente a una cella ogni `step` px e restituisce i caratteri
 * da disegnare: { x, y, level }. Le celle scure, trasparenti o fuori dal
 * canvas restano vuote.
 */
export function sampleSource(source, box, { step, threshold, contrast, keep = 1, width: W, height: H }) {
  const { width, height } = sourceSize(source)
  const cols = Math.max(1, Math.floor(box.w / step))
  const rows = Math.max(1, Math.floor(box.h / step))

  const grid = document.createElement('canvas')
  grid.width = cols
  grid.height = rows
  const ctx = grid.getContext('2d', { willReadFrequently: true })
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(source, 0, 0, width, height * keep, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)

  const cells = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = (row * cols + col) * 4
      const alpha = data[i + 3] / 255
      if (alpha < 0.05) continue

      const luma = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
      const light = Math.min(1, Math.max(0, (luma - 0.5) * contrast + 0.5)) * alpha
      if (light < threshold) continue

      const x = box.x + (col + 0.5) * step
      const y = box.y + (row + 0.5) * step
      if (x < -step || y < -step || x > W + step || y > H + step) continue

      cells.push({ x, y, level: Math.min(LEVELS - 1, Math.floor(light * LEVELS)) })
    }
  }
  return cells
}
