import { cx } from '@/lib/cx'
import { Label } from './Label'

/**
 * Spazio per una foto della storia. Senza `src` mostra una griglia con il
 * testo `placeholder`, che gli screen reader saltano. Le misure le decide
 * chi lo usa, con `className` o `style`; `position` sceglie la parte della
 * foto che resta nel ritaglio.
 */
export function PhotoSlot({ src, alt, placeholder, position, className, style }) {
  const frame = cx('rounded-md border border-edge bg-surface', className)

  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={cx('block object-cover', frame)} style={{ ...style, objectPosition: position }} />
  }

  return (
    <div aria-hidden="true" className={cx('slot-grid flex items-end p-4', frame)} style={style}>
      <Label>{placeholder}</Label>
    </div>
  )
}
