import { ArrowRight } from 'lucide-react'
import { scrollToTarget } from '@/lib/scroll'
import { AsciiFigure } from '@/components/ui/AsciiFigure'
import { Button } from '@/components/ui/Button'
import { Spark } from '@/components/ui/Spark'
import { CLAIM } from '@/data/home'
import robotHand from '@/assets/ascii/mano-robot.webp'
import humanHand from '@/assets/ascii/mano-umana.webp'

/* tip: la punta del dito, in frazioni dell'immagine. Le due punte si
   fermano ai lati del punto di luce. */
const ROBOT_FIT = { side: 'L', tip: [0.9985, 0.0776], fitH: 0.72 }
const HUMAN_FIT = { side: 'R', tip: [0, 0.8804], fitH: 0.8 }

/* Le mani sfumano in alto e in basso, senza tagli netti */
const HAND_MASK = 'mask-t-from-86% mask-b-from-84%'

const handleScroll = (event) => {
  event.preventDefault()
  scrollToTarget(event.currentTarget.hash)
}

export function Claim() {
  return (
    <section aria-labelledby="claim-title" className="section-y relative mx-auto max-w-page">
      <div
        aria-hidden="true"
        className="halo pointer-events-none absolute inset-x-1/5 top-19/50 h-23/50 opacity-70"
      />

      <h2 id="claim-title" className="text-grad-front relative mx-auto my-0 max-w-215 px-6 text-center text-claim">
        {CLAIM.title}
      </h2>

      {/* Da md in su è un palco 1440 × 620 (72/31) con i pulsanti sopra, tra
          le mani. Sotto md i pulsanti seguono le mani. */}
      <div className="relative mt-6 md:mt-14 md:aspect-72/31">
        <div className="max-md:relative max-md:h-75 md:absolute md:inset-0">
          <div className="absolute inset-y-0 left-0 w-1/2">
            <AsciiFigure
              source={robotHand}
              ramp="code"
              layout="hand"
              step={6}
              fit={ROBOT_FIT}
              label={CLAIM.robotLabel}
              className={HAND_MASK}
            />
          </div>
          <div className="absolute inset-y-0 right-0 w-1/2">
            <AsciiFigure
              source={humanHand}
              ramp="human"
              layout="hand"
              step={5}
              fit={HUMAN_FIT}
              label={CLAIM.humanLabel}
              className={HAND_MASK}
            />
          </div>
          <Spark className="absolute top-12/25 left-1/2 -translate-1/2" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 px-4 max-md:mt-6 md:absolute md:inset-x-0 md:top-18/25">
          <Button as="a" href="#chi-sono" icon={ArrowRight} onClick={handleScroll}>
            {CLAIM.ctaPrimary}
          </Button>
          <Button as="a" href="#progetti" variant="ghost" onClick={handleScroll}>
            {CLAIM.ctaSecondary}
          </Button>
        </div>
      </div>
    </section>
  )
}
