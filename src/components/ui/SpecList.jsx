import { Fragment } from 'react'
import { cx } from '@/lib/cx'

/** Metadati nome → valore (Anno, Stack…), allineati in due colonne. */
export function SpecList({ items, className }) {
  return (
    <dl className={cx('m-0 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2', className)}>
      {items.map(({ label, value }) => (
        <Fragment key={label}>
          <dt className="label text-ink-faint">{label}</dt>
          <dd className="m-0 text-meta text-ink">{value}</dd>
        </Fragment>
      ))}
    </dl>
  )
}
