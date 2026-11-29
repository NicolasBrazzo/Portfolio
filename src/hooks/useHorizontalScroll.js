import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { scrollToY } from '../lib/scroll'

/* Dove arriva la linea, in frazione della finestra, quando la scena si blocca */
const LINE_LEAD = 0.62

/**
 * Trasforma lo scroll verticale in orizzontale: un px di scroll sposta la
 * scena di un px. Intanto la linea si disegna e il righello si riempie.
 *
 *   <div ref={rootRef}>        → diventa alto quanto serve per scorrere
 *     <div ref={pinRef}>       → sticky e overflow-clip, resta fermo
 *       <div ref={trackRef}>   → la scena, più larga della finestra
 *
 * Il blocco è position: sticky e non il pin di ScrollTrigger: niente
 * contenitori aggiunti al DOM e nessuno scatto quando parte.
 *
 * - lineRef  → tracciato SVG con pathLength={1}
 * - rulerRef → riempimento del righello
 * - road     → la strada (vedi lib/road.js). Se cambia, si ricalcola tutto
 */
export function useHorizontalScroll({ rootRef, pinRef, trackRef, lineRef, rulerRef, road }) {
  useGSAP(
    () => {
      const root = rootRef.current
      const pin = pinRef.current
      const track = trackRef.current

      const distance = () => Math.max(0, track.offsetWidth - pin.clientWidth)

      const setHeight = () => {
        root.style.setProperty('height', `${pin.offsetHeight + distance()}px`)
      }

      /* Quota di linea già disegnata all'inizio */
      const drawn = () => {
        const { paddingLeft } = getComputedStyle(track)
        const x = pin.clientWidth * LINE_LEAD - parseFloat(paddingLeft) - road.startX
        return gsap.utils.clamp(0, 1, x / (road.endX - road.startX))
      }

      /* Un'altezza provvisoria prima di misurare: con la sezione ancora bassa
         quella dopo entrerebbe nello schermo e il browser, per tenerla ferma,
         sposterebbe la pagina. Per lo stesso motivo alla fine non si toglie. */
      if (!root.style.height) root.style.setProperty('height', `${road.width}px`)
      setHeight()

      const timeline = gsap
        .timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: root,
            start: () => `top ${getComputedStyle(pin).top}`,
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(track, { x: 0 }, { x: () => -distance() }, 0)
        /* autoRound: GSAP arrotonda i px all'intero, ma qui si va solo da 1 a 0.
           Serve in entrambi: il valore di partenza si arrotonda a parte */
        .fromTo(
          lineRef.current,
          { strokeDashoffset: () => 1 - drawn(), autoRound: false },
          { strokeDashoffset: 0, autoRound: false },
          0,
        )
        .fromTo(rulerRef.current, { scaleX: 0 }, { scaleX: 1 }, 0)

      /* Con Tab il focus può finire su un elemento fuori dallo schermo: la
         pagina scorre fino a portarlo al centro. Serve un frame di attesa,
         perché prima il browser fa il suo scroll verso l'elemento. */
      let frame = 0
      const revealFocus = ({ target }) => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const box = target.getBoundingClientRect()
          if (box.left >= 0 && box.right <= pin.clientWidth) return

          const { start, end } = timeline.scrollTrigger
          const x = box.left - track.getBoundingClientRect().left
          scrollToY(gsap.utils.clamp(start, end, start + x - (pin.clientWidth - box.width) / 2))
        })
      }

      ScrollTrigger.addEventListener('refreshInit', setHeight)
      track.addEventListener('focusin', revealFocus)

      return () => {
        cancelAnimationFrame(frame)
        ScrollTrigger.removeEventListener('refreshInit', setHeight)
        track.removeEventListener('focusin', revealFocus)
      }
    },
    { dependencies: [rootRef, pinRef, trackRef, lineRef, rulerRef, road], revertOnUpdate: true },
  )
}
