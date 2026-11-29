import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const INTERVAL = 2400

const range = (from, to) => Array.from({ length: to - from }, (_, i) => from + i)

/**
 * Fa girare `total` icone in pochi posti: a ogni intervallo un posto
 * prende la prima icona in attesa e la sua torna in coda. Ritorna gli
 * indici delle icone mostrate, uno per posto.
 *
 * - scopeRef → contenitore: i suoi figli sono i posti, nello stesso ordine
 * - order    → l'ordine in cui i posti cambiano (costante fuori dal componente)
 *
 * Si ferma fuori dallo schermo e a scheda nascosta, e non parte sotto
 * reduced motion. I posti nascosti dal CSS vengono saltati.
 */
export function useIconRotation(scopeRef, { order, total }) {
  const [icons, setIcons] = useState(() => ({
    shown: range(0, order.length),
    queue: range(order.length, total),
  }))

  useEffect(() => {
    const scope = scopeRef.current
    if (!scope || prefersReducedMotion()) return

    const slots = [...scope.children]
    const visible = new Set()
    let timer = 0
    let turn = 0

    const rotate = () => {
      if (document.hidden) return
      const offset = order.findIndex((_, i) => visible.has(slots[order[(turn + i) % order.length]]))
      if (offset < 0) return

      const slot = order[(turn + offset) % order.length]
      turn += offset + 1
      setIcons(({ shown, queue: [next, ...rest] }) => ({
        shown: shown.map((icon, i) => (i === slot ? next : icon)),
        queue: [...rest, shown[slot]],
      }))
    }

    /* Un posto con display: none non interseca mai */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target)
        else visible.delete(target)
      })
      if (visible.size > 0) {
        timer ||= setInterval(rotate, INTERVAL)
      } else {
        clearInterval(timer)
        timer = 0
      }
    })
    slots.forEach((slot) => observer.observe(slot))

    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [scopeRef, order, total])

  return icons.shown
}
