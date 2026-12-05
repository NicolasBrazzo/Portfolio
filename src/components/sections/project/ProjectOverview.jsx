import { Label } from '@/components/ui/Label'
import { PROJECT_PAGE } from '@/data/projectPage'
import { SectionTitle } from './SectionTitle'

const COPY = PROJECT_PAGE

/** Panoramica + coppia problema / approccio, separati da una linea e non da card. */
export function ProjectOverview({ project }) {
  const panels = [
    { label: COPY.challenge.label, text: project.challenge },
    { label: COPY.solution.label, text: project.solution },
  ].filter((panel) => panel.text?.trim())

  return (
    <section aria-labelledby="overview-title" className="section-y gutter relative mx-auto max-w-content">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10 lg:gap-18">
        <div className="flex flex-col md:min-w-0 md:flex-20">
          <SectionTitle id="overview-title">{COPY.overview.title}</SectionTitle>
        </div>
        {project.overview?.trim() && (
          <p className="m-0 max-w-measure text-body-lg text-ink-soft md:min-w-0 md:flex-23">{project.overview}</p>
        )}
      </div>

      {panels.length > 0 && (
        <div className="mt-14 grid grid-cols-1 gap-x-18 md:grid-cols-2 lg:mt-24">
          {panels.map((panel) => (
            <div key={panel.label} className="flex flex-col gap-3 border-t border-line py-6">
              <Label as="h3" tone="accent" className="m-0">
                {panel.label}
              </Label>
              <p className="m-0 text-body text-ink-soft">{panel.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
