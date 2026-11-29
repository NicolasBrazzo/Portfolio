import { scrollToTarget } from '@/lib/scroll'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { FOOTER_COPY, OWNER } from '@/constants/site'

/* Si scorre all'inizio del documento e non a #top, che sta sotto la navbar
   e il suo bordo: la pagina si fermerebbe 1px prima. Il focus passa al nome
   nella navbar, il primo link: resterebbe in fondo alla pagina e Tab non
   ripartirebbe dall'inizio. */
const backToTop = (event) => {
  event.preventDefault()
  scrollToTarget(document.documentElement)
  document.querySelector('header a')?.focus({ preventScroll: true })
}

/**
 * La riga che chiude ogni pagina: copyright e "Torna su". Niente social:
 * stanno nei contatti, una volta sola.
 */
export function Footer() {
  return (
    // gap-2: a 320px, con uno spazio più largo, la riga andrebbe a capo
    <footer className="gutter mx-auto flex max-w-content items-center justify-between gap-2 border-t border-line pt-6 pb-8 whitespace-nowrap">
      <p className="label m-0 text-ink-faint">
        © {new Date().getFullYear()} {OWNER}
      </p>
      <ArrowLink variant="up" href="#top" onClick={backToTop}>
        {FOOTER_COPY.top}
      </ArrowLink>
    </footer>
  )
}
