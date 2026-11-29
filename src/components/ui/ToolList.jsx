import { cx } from '@/lib/cx'
import { Label } from './Label'

/* Il livello si legge dalla luminosità, mai da un numero */
const LEVELS = {
  daily: { list: 'text-ink-bright' },
  confident: { list: 'text-ink-dim' },
  /* Tratteggiato perché è ancora in corso */
  learning: {
    list: 'text-ink-muted',
    name: 'underline decoration-lavender-dash decoration-dashed decoration-2 underline-offset-7',
  },
}

/**
 * Lo stack a livelli: nomi grandi separati da "/", una lista per livello.
 * Solo nomi scritti: niente conteggi, icone o loghi.
 *
 * - tiers → [{ level, title, items }], con i nomi già in ordine di
 *           importanza. level: "daily" | "confident" | "learning"
 */
export function ToolList({ tiers, className }) {
  return (
    <div className={className}>
      {tiers.map(({ level, title, items }) => (
        <div key={level} className="border-t border-line py-6 last:border-b">
          <Label as="h3" className="m-0 mb-3">
            {title}
          </Label>
          <ul className={cx('m-0 flex list-none flex-wrap gap-y-1 p-0 text-list', LEVELS[level].list)}>
            {items.map((item, i) => (
              <li key={item} className="inline-flex items-baseline">
                <span className={LEVELS[level].name}>{item}</span>
                {i < items.length - 1 && (
                  <span aria-hidden="true" className="mx-2.5 font-normal text-separator">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
