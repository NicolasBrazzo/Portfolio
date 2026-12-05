import { cx } from '@/lib/cx'

/**
 * Il titolo di una sezione della pagina progetto. Il gradiente colora solo
 * il riquadro: pb-2 salva la g e la y, self-stretch l'ultima lettera, che
 * il tracking negativo farebbe uscire.
 */
export function SectionTitle({ id, className, children }) {
  return (
    <h2 id={id} className={cx('text-grad-front m-0 -mb-2 self-stretch pb-2 text-title', className)}>
      {children}
    </h2>
  )
}
