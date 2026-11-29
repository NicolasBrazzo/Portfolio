import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cx } from '@/lib/cx'

/* Per quanto resta la conferma, in ms */
const CONFIRM_TIME = 1800

/**
 * Copia il testo e dice se ci è riuscita. Senza accesso agli appunti
 * seleziona il testo visibile e prova con execCommand. Se fallisce anche
 * così, il testo resta selezionato, pronto da copiare a mano.
 */
async function copyText(text, node) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const selection = window.getSelection()
    selection.selectAllChildren(node)
    if (!document.execCommand('copy')) return false
    selection.removeAllRanges()
    return true
  }
}

/**
 * Pillola che copia un valore e conferma con una spunta, solo se la copia
 * è riuscita. Va accanto al valore che copia.
 *
 * - text      → il valore da copiare
 * - targetRef → l'elemento che lo mostra
 * - labels    → { copy, copied } le due etichette, { what } cosa si copia e
 *               { done } la conferma, solo per gli screen reader
 */
export function CopyChip({ text, targetRef, labels }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    const done = await copyText(text, targetRef.current)
    clearTimeout(timer.current)
    setCopied(done)
    if (done) timer.current = setTimeout(() => setCopied(false), CONFIRM_TIME)
  }

  const Icon = copied ? Check : Copy

  return (
    <span className="relative inline-flex shrink-0">
      {/* after: allarga l'area cliccabile a 44px */}
      <button
        type="button"
        onClick={copy}
        className="label relative inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-lift px-3.5 text-lavender-text transition duration-200 after:absolute after:-inset-1.25 hover:border-lavender-edge hover:bg-lavender-tint"
      >
        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
        {/* Le due etichette stanno una sull'altra: la larghezza non cambia */}
        <span className="grid text-left">
          <span className={cx('col-start-1 row-start-1', copied && 'invisible')}>
            {labels.copy}
            <span className="sr-only"> {labels.what}</span>
          </span>
          <span className={cx('col-start-1 row-start-1', !copied && 'invisible')}>{labels.copied}</span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied && labels.done}
      </span>
    </span>
  )
}
