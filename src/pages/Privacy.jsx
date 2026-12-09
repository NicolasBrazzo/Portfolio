import { Link } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { HeroLight } from '@/components/ui/HeroLight'
import { Label } from '@/components/ui/Label'
import { SpecList } from '@/components/ui/SpecList'
import { PRIVACY_PAGE } from '@/data/privacy'

const COPY = PRIVACY_PAGE

/** Un paragrafo o una voce di lista: testo con, a volte, un link dentro. */
function Rich({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return part

    const external = part.href.startsWith('http')
    return (
      <a
        key={i}
        href={part.href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        className="font-semibold wrap-anywhere text-lavender-text underline underline-offset-2"
      >
        {part.text}
      </a>
    )
  })
}

function Block({ block }) {
  if (Array.isArray(block)) {
    return (
      <p className="m-0 text-body text-ink-soft">
        <Rich parts={block} />
      </p>
    )
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {block.list.map((item, i) => (
        <li key={i} className="relative pl-5 text-body text-ink-soft">
          <span aria-hidden="true" className="absolute top-2.5 left-0 size-1.5 rounded-full bg-lavender" />
          <Rich parts={item} />
        </li>
      ))}
    </ul>
  )
}

/** Una sezione: titolo a sinistra, testo a destra, separate da una linea e non da card. */
function PolicySection({ id, title, blocks }) {
  const titleId = `${id}-title`

  return (
    <section
      aria-labelledby={titleId}
      className="flex flex-col gap-5 border-t border-line py-10 md:flex-row md:items-start md:gap-10 lg:gap-18 lg:py-14"
    >
      <h2 id={titleId} className="m-0 text-heading text-balance text-ink-bright md:min-w-0 md:flex-20">
        {title}
      </h2>
      <div className="flex max-w-measure flex-col gap-4 text-pretty md:min-w-0 md:flex-23">
        {blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </section>
  )
}

export function Privacy() {
  return (
    <PageShell>
      <section aria-labelledby="privacy-title" className="relative overflow-x-clip">
        <HeroLight />

        <div className="gutter relative mx-auto max-w-content pt-8 lg:pt-12">
          <ArrowLink as={Link} to="/" variant="back">
            {COPY.back}
          </ArrowLink>

          <div className="mt-10 flex flex-col items-start gap-5 lg:mt-16">
            <Label tone="accent">{COPY.label}</Label>
            {/* pb-4: il gradiente colora solo il riquadro e taglierebbe le discendenti */}
            <h1 id="privacy-title" className="text-grad-front m-0 -mb-4 self-stretch pb-4 text-display">
              {COPY.title}
            </h1>
          </div>

          {/* Colonne in proporzione 1,15 : 1 (23 : 20), come la pagina progetto */}
          <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-start lg:mt-14 lg:gap-18">
            <p className="m-0 max-w-measure text-body-lg text-pretty text-ink-soft md:min-w-0 md:flex-23">
              {COPY.intro}
            </p>
            <SpecList items={COPY.specs} className="md:min-w-0 md:flex-20" />
          </div>
        </div>
      </section>

      <div className="gutter mx-auto max-w-content pt-16 pb-20 lg:pt-24 lg:pb-32">
        {COPY.sections.map((section) => (
          <PolicySection key={section.id} {...section} />
        ))}
      </div>
    </PageShell>
  )
}
