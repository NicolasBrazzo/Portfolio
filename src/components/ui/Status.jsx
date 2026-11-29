import { cx } from '@/lib/cx'

/**
 * Il puntino "disponibile" con la frase che lo spiega. Sta solo nei
 * contatti ed è l'unico posto in cui si usa il verde.
 */
export function Status({ className, children }) {
  return (
    <p className={cx('m-0 flex items-start gap-3.5 text-body-lg text-ink-soft', className)}>
      <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-available shadow-available" />
      {children}
    </p>
  )
}
