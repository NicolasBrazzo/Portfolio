import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll'
import { Label } from '@/components/ui/Label'
import { PhotoSlot } from '@/components/ui/PhotoSlot'
import { Ruler } from '@/components/ui/Ruler'
import { JOURNEY_SECTION } from '@/data/home'
import { CHAPTERS } from '@/data/journey'
import { JourneyChapter, JourneyIntro } from './JourneyParts'

/** Nodo vuoto per le tappe normali, pieno con alone per imprevisti e svolte. */
function Node({ x, y, turn }) {
  if (!turn) return <circle cx={x} cy={y} r={7} strokeWidth={2} className="fill-ground stroke-lavender-text" />

  return (
    <>
      <circle cx={x} cy={y} r={16} className="fill-lavender-faint" />
      <circle cx={x} cy={y} r={7} className="fill-lavender" />
    </>
  )
}

/** La strada: tratteggiata dove non è ancora percorsa, piena fin dove si è arrivati. */
function Road({ road, lineRef }) {
  return (
    <svg
      aria-hidden="true"
      width={road.width}
      height={road.height}
      viewBox={`0 0 ${road.width} ${road.height}`}
      className="pointer-events-none absolute top-0 left-0 max-w-none overflow-visible"
    >
      <polyline
        points={road.points}
        strokeWidth={1.5}
        strokeDasharray="4 7"
        className="fill-none stroke-lavender-faint"
      />
      {/* Il vuoto del tratteggio è più lungo della linea: così i suoi estremi
          arrotondati non lasciano un punto all'inizio e alla fine */}
      <polyline
        ref={lineRef}
        points={road.points}
        pathLength={1}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="1 2"
        className="fill-none stroke-trail drop-shadow-(--shadow-trail)"
      />
      {road.stops.map(({ x, y, tick }, i) => (
        <g key={x}>
          {tick && (
            <line
              x1={x}
              x2={x}
              y1={tick.from}
              y2={tick.to}
              strokeWidth={1}
              strokeDasharray="2 4"
              className="stroke-lavender-edge"
            />
          )}
          <Node x={x} y={y} turn={CHAPTERS[i].turn} />
        </g>
      ))}
    </svg>
  )
}

/**
 * La versione orizzontale: la scena resta ferma sotto la navbar e scorre
 * di lato mentre la strada si disegna e sale verso destra.
 */
export function JourneyRoad({ road }) {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const lineRef = useRef(null)
  const rulerRef = useRef(null)
  useHorizontalScroll({ rootRef, pinRef, trackRef, lineRef, rulerRef, road })

  return (
    <div ref={rootRef}>
      <div ref={pinRef} className="below-nav sticky top-18 flex flex-col justify-center gap-4 overflow-clip">
        <div ref={trackRef} className="gutter w-max shrink-0 will-change-transform">
          <div className="relative" style={{ width: road.width, height: road.height }}>
            <Road road={road} lineRef={lineRef} />

            <div className="absolute left-0 w-110" style={{ top: road.introTop }}>
              <JourneyIntro>
                <Label
                  as="p"
                  tone="accent"
                  aria-hidden="true"
                  className="m-0 mt-2 inline-flex items-center gap-2.5"
                >
                  {JOURNEY_SECTION.hint}
                  <ArrowRight className="nudge-x size-4" />
                </Label>
              </JourneyIntro>
            </div>

            <ol className="m-0 list-none p-0">
              {CHAPTERS.map((chapter, i) => {
                const stop = road.stops[i]
                return (
                  <li key={chapter.title}>
                    <div className="absolute w-85" style={stop.chapter}>
                      <JourneyChapter chapter={chapter} />
                    </div>
                    {chapter.photo && stop.photo && (
                      <PhotoSlot
                        src={chapter.photo.src}
                        alt={chapter.photo.alt}
                        position={chapter.photo.position}
                        placeholder={JOURNEY_SECTION.photoPlaceholder}
                        className="absolute"
                        style={stop.photo}
                      />
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        </div>

        <div className="gutter w-full shrink-0">
          <Ruler fillRef={rulerRef} />
        </div>
      </div>
    </div>
  )
}
