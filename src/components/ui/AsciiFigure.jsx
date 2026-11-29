import { useEffect, useMemo, useRef } from 'react'
import { cx } from '@/lib/cx'
import { createAsciiFigure } from '@/lib/ascii'

/**
 * Figura fatta di caratteri ASCII su canvas. Riempie il contenitore, che
 * ne decide le dimensioni. Mai cornici o bordi: al massimo un `halo` dietro.
 *
 * - source → URL di un'immagine in scala di grigi con alfa, oppure una
 *            funzione che restituisce un canvas. Se cambia e la figura è
 *            "live", si ricompone nella nuova
 * - ramp   → "main" | "code" | "human" | "backdrop"
 * - layout → "photo" | "icon" | "hand" | "figure" | "field" (vedi
 *            lib/ascii/layouts.js)
 * - step   → passo dei caratteri in px: più piccolo, più dettaglio.
 *            4–7 per le figure, 13 per i campi di sfondo
 * - motion → "static": già composta e ferma. "live": si compone all'arrivo
 *            e reagisce al mouse (solo nella hero)
 * - radius → raggio d'azione del mouse in px, 0 = non reagisce
 * - delay  → attesa in ms prima di comporsi
 * - fit    → opzioni dei layout "hand" e "figure". Va dichiarato fuori dal
 *            componente: un oggetto nuovo a ogni render ricrea la figura
 * - label  → descrizione della figura. Senza, è decorativa
 */
export function AsciiFigure({
  source,
  ramp = 'main',
  layout = 'photo',
  step = 5,
  motion = 'static',
  radius = 0,
  delay = 0,
  fit,
  label,
  className,
}) {
  const canvasRef = useRef(null)
  const figureRef = useRef(null)

  const options = useMemo(
    () => ({ ramp, layout, step, motion, radius, delay, fit }),
    [ramp, layout, step, motion, radius, delay, fit],
  )

  useEffect(() => {
    const figure = createAsciiFigure(canvasRef.current, options)
    figureRef.current = figure
    return () => figure.destroy()
  }, [options])

  /* Dipende anche da options: una figura ricreata parte senza sorgente */
  useEffect(() => {
    figureRef.current.setSource(source)
  }, [source, options])

  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }

  return <canvas ref={canvasRef} className={cx('block size-full', className)} {...a11y} />
}
