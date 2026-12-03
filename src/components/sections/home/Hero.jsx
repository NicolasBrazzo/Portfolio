import { useRef } from 'react'
import { useFitText } from '@/hooks/useFitText'
import { AsciiDust } from '@/components/ui/AsciiDust'
import { AsciiFigure } from '@/components/ui/AsciiFigure'
import { OWNER } from '@/constants/site'
import { HERO } from '@/data/home'
import portrait from '@/assets/ascii/ritratto.png'

/* Da md in su gli elementi stanno su un palco 1440 × 1040 (18/13), con le
   posizioni del prototipo scritte come frazioni del palco. Sotto md è una
   colonna. */

/* La polvere parte quando il ritratto ha finito di comporsi, in ms */
const DUST_DELAY = 2500

export function Hero() {
  const titleRef = useRef(null)
  const portraitRef = useRef(null)

  useFitText(titleRef)

  return (
    <section aria-label={HERO.label} className="relative overflow-x-clip">
      {/* Le luci partono da dietro la navbar, alta 18 */}
      <div
        aria-hidden="true"
        className="light-nebula pointer-events-none absolute inset-x-0 -top-18 bottom-0 overflow-clip"
      >
        <div className="light-beam absolute -top-3/10 -left-7/50 h-19/20 w-31/50" />
      </div>

      <div className="relative mx-auto max-w-page max-md:gutter max-md:flex max-md:flex-col max-md:items-center max-md:pt-8 max-md:pb-7 md:aspect-18/13">
        <p className="text-grad-front m-0 text-center text-name md:absolute md:inset-x-0 md:top-77/500">{OWNER}</p>
        <p className="m-0 flex items-center justify-center gap-3 text-body-lg font-medium text-ink-soft max-md:mt-2 md:absolute md:inset-x-0 md:top-1/5">
          {HERO.role}
          <span aria-hidden="true" className="size-1.25 rounded-full bg-lavender shadow-dot" />
          <span className="text-lavender-pale">{HERO.roleAccent}</span>
        </p>

        <div
          ref={portraitRef}
          className="max-md:relative max-md:mt-6 max-md:h-95 max-md:w-full md:absolute md:top-111/500 md:left-283/1000 md:h-137/250 md:w-217/500"
        >
          <div aria-hidden="true" className="halo pointer-events-none absolute -inset-x-3/25 -top-3/50 -bottom-7/50" />
          {/* Sale verso nome e ruolo: in alto sfuma prima di arrivarci. Su mobile non c'è.
              Un canvas non si allunga con inset: le misure vanno date */}
          <AsciiDust
            source={portrait}
            anchorRef={portraitRef}
            delay={DUST_DELAY}
            className="absolute top-0 -left-1/5 h-full w-7/5 mask-t-from-82% max-md:hidden"
          />
          <AsciiFigure
            source={portrait}
            motion="live"
            step={5}
            radius={70}
            label={HERO.portraitLabel}
            className="relative"
          />
        </div>

        {/* pt-4: con un'interlinea così stretta il gradiente taglierebbe il punto della i */}
        <h1
          ref={titleRef}
          className="text-grad-front m-0 pt-4 text-center text-display-xl whitespace-nowrap max-md:relative max-md:-mt-20 max-md:w-full md:absolute md:inset-x-0 md:bottom-3/250"
        >
          <span className="inline-block">{HERO.title}</span>
        </h1>
      </div>
    </section>
  )
}
