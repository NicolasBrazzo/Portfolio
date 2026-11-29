/**
 * Righello con una tacca ogni 28px, che si riempie di lavanda mentre si
 * avanza in una sezione a scroll orizzontale. Decorativo.
 *
 * - fillRef → il riempimento: chi lo usa ne anima scaleX da 0 a 1
 */
export function Ruler({ fillRef }) {
  return (
    <div aria-hidden="true" className="ruler-ticks relative h-3">
      <div className="absolute inset-x-0 top-0 h-px bg-line-strong" />
      <div ref={fillRef} className="absolute inset-x-0 top-0 h-px origin-left bg-lavender-text shadow-ruler" />
    </div>
  )
}
