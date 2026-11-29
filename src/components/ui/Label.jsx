import { cx } from '@/lib/cx'

const TONES = {
  muted: 'text-ink-muted',
  accent: 'text-lavender-text',
  soft: 'text-ink-soft',
  turn: 'rounded-xs bg-lavender px-2 py-0.5 text-on-lavender',
}

/**
 * Etichetta mono maiuscola. Il testo si scrive in minuscolo normale: il
 * maiuscolo lo mette lo stile. Mai numeri d'ordine o conteggi.
 *
 * - tone → "muted": categorie, titoletti, "Trovami su".
 *          "accent": accesa, per l'informazione che conta.
 *          "soft": le etichette dei campi di un modulo.
 *          "turn": il tag pieno, solo per i cambi di direzione della
 *          storia ("Imprevisto", "Svolta"), mai come badge generico
 */
export function Label({ as: Tag = 'span', tone = 'muted', className, children, ...rest }) {
  return (
    <Tag className={cx('label', TONES[tone], className)} {...rest}>
      {children}
    </Tag>
  )
}
