import { ArrowRight } from 'lucide-react'
import { cx } from '@/lib/cx'

/**
 * Link testuale che porta avanti nel sito: mono maiuscolo, con la freccia
 * che scorre all'hover.
 *
 * - as → tag o componente (es. "a", Link)
 */
export function ArrowLink({ as: Tag = 'a', className, children, ...rest }) {
  return (
    <Tag
      className={cx(
        'group/link label inline-flex min-h-11 items-center gap-2.5 text-lavender-text no-underline',
        className,
      )}
      {...rest}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition duration-200 motion-safe:group-hover/link:translate-x-1"
      />
    </Tag>
  )
}
