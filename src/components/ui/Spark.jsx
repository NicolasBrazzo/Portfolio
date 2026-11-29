import { cx } from '@/lib/cx'

const SIZES = {
  dot: 'size-2',
  period: 'spark-period inline-block',
}

/**
 * Il punto di luce: il contatto tra design e codice. Al massimo due volte
 * in tutta la pagina (tra le mani e in "Parliamone"). Decorativo; la
 * posizione la decide chi lo usa.
 *
 * - size → "dot": 8px. "period": il punto che chiude una frase, in
 *          proporzione al testo
 */
export function Spark({ size = 'dot', className }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'animate-spark rounded-full bg-spark shadow-spark motion-reduce:animate-none',
        SIZES[size],
        className,
      )}
    />
  )
}
