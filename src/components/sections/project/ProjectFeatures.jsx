import { PROJECT_PAGE } from '@/data/projectPage'
import { SectionTitle } from './SectionTitle'

const COPY = PROJECT_PAGE.features

/** Le funzionalità come righe separate da una linea: niente numeri, niente card. */
export function ProjectFeatures({ features }) {
  return (
    <section aria-labelledby="features-title" className="section-y gutter relative mx-auto max-w-content">
      <div className="flex flex-col items-start gap-5">
        <SectionTitle id="features-title">{COPY.title}</SectionTitle>
        <p className="m-0 max-w-85 text-body text-ink-soft">{COPY.lead}</p>
      </div>

      <ul className="m-0 mt-10 list-none p-0 lg:mt-14">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="flex flex-col gap-3 border-t border-line py-6 last:border-b md:flex-row md:items-baseline md:gap-10 lg:gap-18 lg:py-8"
          >
            <h3 className="m-0 text-heading text-ink-bright md:min-w-0 md:flex-20">{feature.title}</h3>
            <p className="m-0 max-w-measure text-body text-ink-soft md:min-w-0 md:flex-23">{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
