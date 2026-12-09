import { cx } from '@/lib/cx'
import { PhotoSlot } from '@/components/ui/PhotoSlot'
import { JOURNEY_SECTION } from '@/data/home'
import { CHAPTERS } from '@/data/journey'
import { JourneyChapter, JourneyIntro } from './JourneyParts'

/**
 * La versione verticale: una linea ferma con i capitoli impilati. Serve
 * sotto md, nelle finestre troppo basse per la strada e con reduced
 * motion. Da md in su l'introduzione sta accanto alla linea.
 */
export function JourneyList() {
  return (
    <div className="section-y gutter mx-auto grid max-w-content gap-14 md:grid-cols-2">
      <JourneyIntro />

      <ol className="m-0 flex max-w-measure list-none flex-col gap-11 border-l border-lavender-line p-0 pl-7">
        {CHAPTERS.map((chapter) => (
          <li key={chapter.title} className="relative">
            <span
              aria-hidden="true"
              className={cx(
                'absolute top-1 -left-7 size-2.5 -translate-x-1/2 rounded-full',
                chapter.turn ? 'bg-lavender ring-4 ring-lavender-faint' : 'border-2 border-lavender-text bg-ground',
              )}
            />
            <JourneyChapter chapter={chapter} />
            {chapter.photo?.inList && (
              <PhotoSlot
                src={chapter.photo.src}
                alt={chapter.photo.alt}
                position={chapter.photo.position}
                placeholder={JOURNEY_SECTION.photoPlaceholder}
                className="mt-5 aspect-4/3 w-full"
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
