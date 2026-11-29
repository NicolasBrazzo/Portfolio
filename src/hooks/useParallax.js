import { gsap, useGSAP } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Parallasse leggero allo scroll: l'elemento si sposta in verticale tra
 * -distance e +distance px, ed è al suo posto quando l'inizio del
 * contenitore arriva al 55% della finestra. Mai sotto reduced motion.
 *
 * Lo scroll si misura sul contenitore (il genitore), che non si muove.
 *
 * - distance → spostamento massimo in px
 * - speed    → px di spostamento per ogni px di scroll
 */
export function useParallax(ref, { distance = 18, speed = 0.08 } = {}) {
  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return

      const travel = distance / speed
      gsap.fromTo(
        el,
        { y: -distance },
        {
          y: distance,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: `top 55%+=${travel}`,
            end: `top 55%-=${travel}`,
            scrub: true,
          },
        },
      )
    },
    { dependencies: [ref, distance, speed] },
  )
}
