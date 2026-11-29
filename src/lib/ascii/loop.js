/**
 * Un solo requestAnimationFrame per tutte le figure in movimento. Parte
 * con la prima, si ferma con l'ultima, e solo mentre gira ascolta il mouse.
 *
 * La fisica avanza a passi fissi di 1/60 di secondo: la velocità è la
 * stessa su schermi a 60 e a 120Hz.
 */

/** Durata di un passo, in secondi. */
export const STEP = 1 / 60

/* Dopo una pausa o un frame lento non si recupera tutto il tempo perso */
const MAX_STEPS = 4

const updates = new Set()
let frame = 0
let last = 0
let pending = 0

/* Posizione del mouse nella finestra, null quando non c'è */
let pointer = null

const onMove = (event) => {
  /* Al tocco il puntatore non "esce": resterebbe un buco nella figura */
  pointer = event.pointerType === 'touch' ? null : { x: event.clientX, y: event.clientY }
}

const onLeave = () => {
  pointer = null
}

function tick(now) {
  frame = requestAnimationFrame(tick)
  pending += Math.min((now - last) / 1000 / STEP, MAX_STEPS)
  last = now

  /* round e non floor: a 60Hz le piccole oscillazioni danno sempre un passo */
  const steps = Math.round(pending)
  if (steps < 1) return
  pending -= steps
  updates.forEach((update) => update(steps))
}

function start() {
  last = performance.now()
  pending = 0
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  frame = requestAnimationFrame(tick)
}

function stop() {
  cancelAnimationFrame(frame)
  window.removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  pointer = null
}

/** Aggiunge una figura al loop: update(steps) riceve i passi da fare. */
export function joinLoop(update) {
  if (updates.has(update)) return
  updates.add(update)
  if (updates.size === 1) start()
}

export function leaveLoop(update) {
  if (updates.delete(update) && updates.size === 0) stop()
}

/** Il mouse in coordinate dell'elemento, o null se è più lontano di `radius`. */
export function pointerNear(el, radius) {
  if (!pointer || radius <= 0) return null
  const rect = el.getBoundingClientRect()
  const x = pointer.x - rect.left
  const y = pointer.y - rect.top
  const near = x > -radius && y > -radius && x < rect.width + radius && y < rect.height + radius
  return near ? { x, y } : null
}
