import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import { cx } from '@/lib/cx'

const INTERNAL = 'label gap-2.5 text-lavender-text'

const VARIANTS = {
  in: {
    icon: ArrowRight,
    link: INTERNAL,
    arrow: 'motion-safe:group-hover/link:translate-x-1',
  },
  up: {
    icon: ArrowUp,
    link: INTERNAL,
    arrow: 'motion-safe:group-hover/link:-translate-y-1',
  },
  /* L'unica freccia prima del testo: indica dove si torna */
  back: {
    icon: ArrowLeft,
    link: `${INTERNAL} flex-row-reverse`,
    arrow: 'motion-safe:group-hover/link:-translate-x-1',
  },
  out: {
    icon: ArrowUpRight,
    link: 'gap-2 text-body-lg font-semibold tracking-tight text-ink',
    arrow:
      'text-lavender motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5',
  },
}

/**
 * Link testuale con la freccia dopo il testo, che si muove all'hover.
 *
 * - variant → "in": porta avanti nel sito, maiuscolo con →.
 *             "up": come "in", ma torna a inizio pagina con ↑.
 *             "back": come "in", ma torna alla pagina precedente con ←,
 *             messa prima del testo
 *             "out": esce dal sito (GitHub, LinkedIn), in sans con ↗
 * - as      → tag o componente (es. "a", Link)
 */
export function ArrowLink({ as: Tag = 'a', variant = 'in', className, children, ...rest }) {
  const { icon: Icon, link, arrow } = VARIANTS[variant]

  return (
    <Tag className={cx('group/link inline-flex min-h-11 items-center no-underline', link, className)} {...rest}>
      {children}
      <Icon aria-hidden="true" className={cx('size-4 shrink-0 transition duration-200', arrow)} />
    </Tag>
  )
}
