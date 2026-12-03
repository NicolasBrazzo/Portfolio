import { useEffect, useRef } from 'react'
import { cx } from '@/lib/cx'
import { createAsciiDust } from '@/lib/ascii'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * Polvere di caratteri ASCII che si stacca dal contorno di una figura,
 * sale e si spegne allontanandosi. Decorativa, non reagisce al mouse.
 * Il canvas è dimensionato dal CSS e può uscire dalla figura.
 *
 * - source    → la stessa sorgente della figura
 * - anchorRef → il contenitore in cui la figura è impaginata
 * - layout    → il layout della figura (vedi lib/ascii/layouts.js)
 * - count     → particelle
 * - delay     → attesa in ms prima delle prime particelle
 *
 * Con display: none (per esempio sotto un breakpoint) non gira; con
 * prefers-reduced-motion non compare.
 */
export function AsciiDust({ source, anchorRef, layout = 'photo', count = 250, delay = 0, className }) {
  const canvasRef = useRef(null)
  const enabled = !prefersReducedMotion()

  useEffect(() => {
    if (!enabled) return
    const dust = createAsciiDust(canvasRef.current, { anchor: anchorRef.current, layout, count, delay })
    dust.setSource(source)
    return () => dust.destroy()
  }, [enabled, source, anchorRef, layout, count, delay])

  if (!enabled) return null
  return <canvas ref={canvasRef} aria-hidden="true" className={cx('pointer-events-none block', className)} />
}
