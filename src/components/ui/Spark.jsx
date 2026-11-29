import { cx } from '@/lib/cx'

/**
 * Il punto di luce: il contatto tra design e codice. Al massimo due volte
 * in tutta la pagina (tra le mani e in "Parliamone"). Decorativo; la
 * posizione la decide chi lo usa.
 */
export function Spark({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cx('size-2 animate-spark rounded-full bg-spark shadow-spark motion-reduce:animate-none', className)}
    />
  )
}
