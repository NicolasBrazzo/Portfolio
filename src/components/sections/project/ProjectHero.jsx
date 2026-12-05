import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Button } from '@/components/ui/Button'
import { HeroLight } from '@/components/ui/HeroLight'
import { Label } from '@/components/ui/Label'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { SpecList } from '@/components/ui/SpecList'
import { PROJECT_PAGE } from '@/data/projectPage'

const COPY = PROJECT_PAGE

/* Qui la scheda è completa: in home la riga mostra solo Anno e Stack */
const toSpecs = (project) =>
  [
    { label: COPY.meta.year, value: project.year },
    { label: COPY.meta.duration, value: project.duration },
    { label: COPY.meta.client, value: project.client },
    { label: COPY.meta.role, value: project.role },
    { label: COPY.meta.stack, value: project.stack?.join(' · ') },
  ].filter(({ value }) => value)

function Actions({ liveUrl, repoUrl }) {
  if (!liveUrl && !repoUrl) return null

  return (
    <div className="flex flex-wrap gap-3">
      {liveUrl && (
        <Button as="a" href={liveUrl} target="_blank" rel="noopener noreferrer" icon={ArrowUpRight}>
          {COPY.visit}
        </Button>
      )}
      {repoUrl && (
        <Button
          as="a"
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant={liveUrl ? 'ghost' : 'primary'}
          icon={ArrowUpRight}
        >
          {COPY.code}
        </Button>
      )}
    </div>
  )
}

export function ProjectHero({ project }) {
  return (
    <section aria-labelledby="project-title" className="relative overflow-x-clip">
      <HeroLight />

      <div className="gutter relative mx-auto max-w-content pt-8 lg:pt-12">
        <ArrowLink as={Link} to="/#progetti" variant="back">
          {COPY.back}
        </ArrowLink>

        <div className="mt-10 flex flex-col items-start gap-5 lg:mt-16">
          {project.tag && <Label tone="accent">{project.tag}</Label>}
          {/* pb-4: l'interlinea è più bassa delle lettere e il gradiente
              colora solo il riquadro, quindi taglierebbe le discendenti */}
          <h1 id="project-title" className="text-grad-front m-0 -mb-4 self-stretch pb-4 text-display">
            {project.title}
          </h1>
        </div>

        {/* Colonne in proporzione 1,15 : 1 (23 : 20), come le righe dei progetti */}
        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-start lg:mt-14 lg:gap-18">
          <div className="flex flex-col items-start gap-8 md:min-w-0 md:flex-23">
            <p className="m-0 max-w-measure text-body-lg text-ink-soft">{project.description}</p>
            <Actions liveUrl={project.liveUrl} repoUrl={project.repoUrl} />
          </div>
          <SpecList items={toSpecs(project)} className="md:min-w-0 md:flex-20" />
        </div>

        <div className="relative mt-14 lg:mt-24">
          <div aria-hidden="true" className="halo pointer-events-none absolute -inset-x-1/10 -inset-y-1/5 opacity-70" />
          {/* La cornice è già relative (edge-light): sta sopra l'alone */}
          <MediaFrame src={project.image} alt={project.imageAlt} placeholder={COPY.placeholder} />
        </div>
      </div>
    </section>
  )
}
