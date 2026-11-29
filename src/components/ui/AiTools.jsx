import { useRef } from 'react'
import { useDecode } from '@/hooks/useDecode'
import { cx } from '@/lib/cx'
import { Label } from './Label'

/**
 * La colonna degli strumenti AI, separata dallo stack: mono, gradiente e
 * linea lavanda. I nomi si decodificano quando entra nello schermo; gli
 * screen reader leggono sempre quelli veri.
 *
 * - items → i nomi, in un array dichiarato fuori dal componente (vedi useDecode)
 */
export function AiTools({ title, items, className }) {
  const ref = useRef(null)
  const texts = useDecode(ref, items)

  return (
    <div ref={ref} className={cx('border-t border-lavender-line pt-6 md:text-right', className)}>
      <Label as="h3" tone="accent" className="over-figure m-0 mb-4">
        {title}
      </Label>
      {/* Niente over-figure sui nomi: l'ombra coprirebbe il gradiente del testo */}
      <ul className="text-grad-ai m-0 flex list-none flex-col gap-1 p-0 font-mono text-mono-display whitespace-nowrap">
        {items.map((item, i) => (
          <li key={item}>
            <span className="sr-only">{item}</span>
            <span aria-hidden="true">{texts[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
