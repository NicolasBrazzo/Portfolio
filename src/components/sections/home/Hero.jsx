import { useRef } from 'react'
import { cx } from '@/lib/cx'
import { ASCII_ICONS } from '@/lib/ascii'
import { useFitText } from '@/hooks/useFitText'
import { useIconRotation } from '@/hooks/useIconRotation'
import { AsciiFigure } from '@/components/ui/AsciiFigure'
import { OWNER } from '@/constants/site'
import { HERO } from '@/data/home'
import portrait from '@/assets/ascii/ritratto.png'

/* Da md in su gli elementi stanno su un palco 1440 × 1040 (18/13), con le
   posizioni del prototipo scritte come frazioni del palco. Sotto md è una
   colonna e restano tre icone. */
const ICON_SLOTS = [
  'md:top-1/50 md:left-53/200',
  'md:top-1/50 md:left-119/200',
  'md:top-169/1000 md:left-12/125',
  'max-md:hidden md:top-19/100 md:left-161/200',
  'max-md:hidden md:top-43/100 md:left-1/25',
  'max-md:hidden md:top-441/1000 md:left-823/1000',
]

/* L'ordine in cui i posti cambiano icona: mai due vicini di seguito */
const ICON_ORDER = [0, 4, 2, 5, 1, 3]

/* Ingresso sfalsato delle icone, in ms */
const ICON_DELAY = 450
const ICON_STAGGER = 140

export function Hero() {
  const titleRef = useRef(null)
  const iconsRef = useRef(null)
  const icons = useIconRotation(iconsRef, { order: ICON_ORDER, total: ASCII_ICONS.length })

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

        <div ref={iconsRef} aria-hidden="true" className="mt-5 grid w-full grid-cols-3 gap-2.5 md:contents">
          {ICON_SLOTS.map((position, slot) => (
            <div key={position} className={cx('h-24 md:absolute md:h-69/500 md:w-7/50', position)}>
              <AsciiFigure
                source={ASCII_ICONS[icons[slot]]}
                layout="icon"
                motion="live"
                step={4}
                radius={44}
                delay={ICON_DELAY + slot * ICON_STAGGER}
              />
            </div>
          ))}
        </div>

        <div className="max-md:relative max-md:mt-3 max-md:h-95 max-md:w-full md:absolute md:top-111/500 md:left-283/1000 md:h-137/250 md:w-217/500">
          <div aria-hidden="true" className="halo pointer-events-none absolute -inset-x-3/25 -top-3/50 -bottom-7/50" />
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
