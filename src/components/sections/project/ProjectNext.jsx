import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Spark } from '@/components/ui/Spark'
import { PROJECT_PAGE } from '@/data/projectPage'

const COPY = PROJECT_PAGE.next

/** Chiusura della pagina progetto: scrivimi o torna agli altri lavori. */
export function ProjectNext() {
  return (
    <section aria-labelledby="next-title" className="relative overflow-x-clip">
      <div aria-hidden="true" className="halo pointer-events-none absolute inset-x-1/5 inset-y-0 opacity-70" />

      <div className="section-y gutter relative mx-auto flex max-w-content flex-col items-start gap-8 border-t border-line">
        {/* Come il titolo dei contatti: pb-2 salva le discendenti dal gradiente */}
        <h2 id="next-title" className="m-0 text-title">
          <span className="text-grad-front inline-block pb-2">{COPY.headline[0]}</span>{' '}
          <span className="text-grad-accent relative inline-block pb-2">
            {COPY.headline[1]}
            <span className="sr-only">.</span>
            <Spark size="period" />
          </span>
        </h2>
        <p className="m-0 max-w-110 text-body text-ink-soft">{COPY.text}</p>
        <div className="flex flex-wrap gap-3">
          <Button as={Link} to="/#contatti" icon={ArrowRight}>
            {COPY.contact}
          </Button>
          <Button as={Link} to="/#progetti" variant="ghost" icon={ArrowRight}>
            {COPY.others}
          </Button>
        </div>
      </div>
    </section>
  )
}
