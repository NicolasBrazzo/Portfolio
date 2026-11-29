import { useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ROADS } from '@/lib/road'
import { JourneyList } from './JourneyList'
import { JOURNEY_TITLE_ID } from './JourneyParts'
import { JourneyRoad } from './JourneyRoad'

const readBreakpoint = () =>
  getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-md').trim()

/**
 * La strada che entra nella finestra, o null se serve la versione
 * verticale: sotto md, con reduced motion o se la finestra è troppo bassa.
 */
function useRoad() {
  const [breakpoint] = useState(readBreakpoint)
  const canScroll = useMediaQuery(`(min-width: ${breakpoint}) and (prefers-reduced-motion: no-preference)`)
  const fitsFull = useMediaQuery(`(min-height: ${ROADS.full.minWindow}px)`)
  const fitsCompact = useMediaQuery(`(min-height: ${ROADS.compact.minWindow}px)`)

  if (!canScroll || !fitsCompact) return null
  return fitsFull ? ROADS.full : ROADS.compact
}

export function Journey() {
  const road = useRoad()

  return (
    <section id="chi-sono" aria-labelledby={JOURNEY_TITLE_ID}>
      {road ? <JourneyRoad road={road} /> : <JourneyList />}
    </section>
  )
}
