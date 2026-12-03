import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const NOISE = '<>/{}[]=+*#%01'

/* In ms: durata di una parola, attesa tra una parola e l'altra, aggiornamento */
const DURATION = 900
const STAGGER = 160
const TICK = 45

const randomChar = () => NOISE[Math.floor(Math.random() * NOISE.length)]

/** Le prime `shown` lettere della parola, poi caratteri casuali. */
const scramble = (word, shown) => word.slice(0, shown) + Array.from(word.slice(shown), randomChar).join('')

/**
 * Decodifica un elenco di parole da caratteri casuali al testo finale, una
 * lettera alla volta. Parte una volta sola, quando metà di `ref` è nello
 * schermo. Sotto reduced motion le parole sono subito quelle finali.
 *
 * I caratteri casuali non sono larghi come le lettere vere: chi lo usa
 * fissa la larghezza su quella della parola finale (vedi AiTools). Il
 * testo che ritorna va nascosto agli screen reader, con accanto la parola vera.
 *
 * `words` va dichiarato fuori dal componente: un array nuovo a ogni
 * render farebbe ripartire la decodifica.
 */
export function useDecode(ref, words) {
  const [texts, setTexts] = useState(() =>
    prefersReducedMotion() ? words : words.map((word) => scramble(word, 0)),
  )

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let timer = 0

    const decode = () => {
      const start = performance.now()
      timer = setInterval(() => {
        const elapsed = performance.now() - start
        const progress = words.map((_, i) => Math.min(1, Math.max(0, (elapsed - i * STAGGER) / DURATION)))

        setTexts(words.map((word, i) => scramble(word, Math.floor(progress[i] * word.length))))
        if (progress.every((value) => value === 1)) clearInterval(timer)
      }, TICK)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        decode()
      },
      { threshold: 0.5 },
    )
    observer.observe(el)

    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [ref, words])

  return texts
}
