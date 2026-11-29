import { useRef } from 'react'
import { useFitText } from '@/hooks/useFitText'
import { useParallax } from '@/hooks/useParallax'

/**
 * Titolo di sezione che sta dietro il contenuto: largo quasi quanto la
 * sezione, con il riflesso che scorre e un parallasse leggero. È il vero
 * <h2> della sezione. Due o tre parole, per due sezioni di fila al massimo.
 *
 * Il contenitore serve a misurare la larghezza e lo scroll: va messo in
 * un blocco largo quanto la sezione, senza margini laterali.
 */
export function BackdropTitle({ id, children }) {
  const ref = useRef(null)
  useFitText(ref, { ratio: 0.985 })
  useParallax(ref)

  return (
    <div>
      <h2
        ref={ref}
        id={id}
        className="text-grad-backdrop m-0 animate-sweep text-center text-display-backdrop whitespace-nowrap select-none motion-reduce:animate-none"
      >
        <span className="inline-block">{children}</span>
      </h2>
    </div>
  )
}
