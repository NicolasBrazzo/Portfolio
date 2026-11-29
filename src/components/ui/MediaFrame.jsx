import { cx } from '@/lib/cx'
import { Label } from './Label'

/**
 * Cornice media 16:10 con il filo di luce in alto. L'immagine è ritagliata
 * dall'alto. Senza `src` mostra una griglia con il testo `placeholder`.
 *
 * `className` e `imageClassName` servono agli effetti guidati dal genitore
 * (es. group-hover).
 */
export function MediaFrame({ src, alt, placeholder, imageClassName, className }) {
  return (
    <div
      className={cx(
        'edge-light aspect-16/10 overflow-hidden rounded-lg border border-edge bg-surface shadow-frame',
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cx('block size-full object-cover object-top', imageClassName)}
        />
      ) : (
        <div className="media-grid flex size-full items-center justify-center">
          <Label>{placeholder}</Label>
        </div>
      )}
    </div>
  )
}
