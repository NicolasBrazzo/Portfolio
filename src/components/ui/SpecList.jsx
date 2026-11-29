import { cx } from '@/lib/cx'

/** Metadati nome → valore (Anno, Stack), allineati in due colonne. */
export function SpecList({ items, className }) {
  return (
    <dl className={cx('m-0 flex flex-col gap-2', className)}>
      {items.map(({ label, value }) => (
        <div key={label} className="flex items-baseline gap-6">
          <dt className="label min-w-12 shrink-0 text-ink-faint">{label}</dt>
          <dd className="m-0 font-mono text-meta text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
