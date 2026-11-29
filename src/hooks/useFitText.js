import { useLayoutEffect } from 'react'

/* Misura di prova: la larghezza del testo cresce in proporzione */
const PROBE = 100

/**
 * Adatta il font-size di un titolo su una riga alla larghezza del suo
 * contenitore. Il testo va dentro uno <span> inline-block, che serve a
 * misurarlo:
 *
 *   <h1 ref={ref} className="whitespace-nowrap"><span className="inline-block">…</span></h1>
 *
 * - ratio → quota della larghezza da riempire (0.985 per i titoli di sfondo)
 * - min, max → limiti in px. Il massimo è quello indicato da display-xl
 */
export function useFitText(ref, { ratio = 0.955, min = 32, max = 460 } = {}) {
  useLayoutEffect(() => {
    const title = ref.current
    const text = title?.firstElementChild
    const box = title?.parentElement
    if (!text || !box) return

    /* Con reduced motion index.css dà a tutto una transizione di 0.01ms: subito
       dopo aver cambiato il font-size si leggerebbe ancora la larghezza vecchia.
       Vale anche per lo span, che eredita la misura con una transizione sua. */
    const measured = [title, text]
    measured.forEach((el) => el.style.setProperty('transition-property', 'none'))

    let frame = 0
    let fittedWidth = 0

    const available = () => {
      const { paddingLeft, paddingRight } = getComputedStyle(box)
      return box.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
    }

    const fit = () => {
      fittedWidth = available()
      title.style.setProperty('font-size', `${PROBE}px`)
      const size = Math.floor((PROBE * fittedWidth * ratio) / (text.offsetWidth || 1))
      title.style.setProperty('font-size', `${Math.min(max, Math.max(min, size))}px`)
    }

    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(fit)
    }

    /* Il titolo può cambiare l'altezza del contenitore: conta solo la larghezza */
    const observer = new ResizeObserver(() => {
      if (available() !== fittedWidth) schedule()
    })

    fit()
    observer.observe(box)
    document.fonts.addEventListener('loadingdone', schedule)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', schedule)
      title.style.removeProperty('font-size')
      measured.forEach((el) => el.style.removeProperty('transition-property'))
    }
  }, [ref, ratio, min, max])
}
