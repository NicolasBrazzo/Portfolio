import { ArrowUpRight } from 'lucide-react'
import { scrollToTarget } from '@/lib/scroll'
import { Button } from '@/components/ui/Button'
import { Chapter } from '@/components/ui/Chapter'
import { JOURNEY_SECTION } from '@/data/home'
import { JOURNEY_INTRO } from '@/data/journey'

/* Le parti di "Chi sono" uguali nella versione orizzontale e in quella verticale */

export const JOURNEY_TITLE_ID = 'about-title'

const handleScroll = (event) => {
  event.preventDefault()
  scrollToTarget(event.currentTarget.hash)
}

/** Titolo e presentazione. `children` va in fondo. */
export function JourneyIntro({ children }) {
  return (
    <div className="flex flex-col items-start gap-4">
      {/* self-stretch: il tracking stretto farebbe uscire l'ultima lettera
          dal riquadro, e il gradiente colora solo quello */}
      <h2
        id={JOURNEY_TITLE_ID}
        className="text-grad-front m-0 mb-1.5 self-stretch text-display whitespace-nowrap"
      >
        {JOURNEY_SECTION.title}
      </h2>
      {JOURNEY_INTRO.map(({ before, strong, after }) => (
        <p key={before} className="m-0 text-body-lg text-ink-soft">
          {before}
          {strong && <strong className="font-semibold text-ink-bright">{strong}</strong>}
          {after}
        </p>
      ))}
      {children}
    </div>
  )
}

/** Un capitolo dei dati, con il pulsante se ne ha uno. */
export function JourneyChapter({ chapter }) {
  const { period, turn, title, figure, text, items, cta } = chapter

  return (
    <Chapter period={period} turn={turn} title={title} figure={figure} text={text} items={items}>
      {cta && (
        <Button as="a" href={cta.href} icon={ArrowUpRight} onClick={handleScroll} className="mt-2">
          {cta.label}
        </Button>
      )}
    </Chapter>
  )
}
