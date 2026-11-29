import { CircleAlert } from 'lucide-react'

/**
 * Errore del modulo, sempre con icona e testo: il colore da solo non
 * basta. Il testo dice cosa manca e come correggere.
 *
 * - id → per collegarlo al campo con aria-describedby
 */
export function FormError({ id, children }) {
  return (
    <p id={id} className="m-0 flex items-start gap-2 text-meta text-danger">
      <CircleAlert aria-hidden="true" className="mt-px size-4 shrink-0" />
      <span className="min-w-0">{children}</span>
    </p>
  )
}
