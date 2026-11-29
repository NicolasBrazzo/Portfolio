import { cx } from '@/lib/cx'

const VARIANTS = {
  primary:
    'bg-linear-to-b from-button-top to-button-bottom text-on-button shadow-button hover:-translate-y-px',
  ghost:
    'border border-line-strong bg-lift text-ink shadow-inset hover:border-lavender-edge hover:bg-lavender-tint',
}

/**
 * Pulsante del sito. `<a href>` quando porta da qualche parte, `<button>`
 * quando esegue un'azione.
 *
 * - variant → "primary" (al massimo uno per vista) | "ghost"
 * - as      → tag o componente (es. "a", Link)
 * - icon    → componente icona lucide, messo dopo il testo
 */
export function Button({ as: Tag = 'button', variant = 'primary', icon: Icon, className, children, ...rest }) {
  return (
    <Tag
      className={cx(
        'inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-md px-5.5',
        'text-ui whitespace-nowrap no-underline transition duration-200',
        'disabled:cursor-wait disabled:opacity-60',
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {Icon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
    </Tag>
  )
}
