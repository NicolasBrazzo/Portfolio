import { cx } from '@/lib/cx'

const TONES = {
  muted: 'text-ink-muted',
  accent: 'text-lavender-text',
}

/**
 * Etichetta mono maiuscola. Il testo si scrive in minuscolo normale: il
 * maiuscolo lo mette lo stile. Mai numeri d'ordine o conteggi.
 *
 * - tone → "muted": categorie, nomi dei campi, titoletti.
 *          "accent": accesa, per l'informazione che conta
 */
export function Label({ as: Tag = 'span', tone = 'muted', className, children, ...rest }) {
  return (
    <Tag className={cx('label', TONES[tone], className)} {...rest}>
      {children}
    </Tag>
  )
}
