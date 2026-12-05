import { Link, useParams } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { ProjectHero } from '@/components/sections/project/ProjectHero'
import { ProjectOverview } from '@/components/sections/project/ProjectOverview'
import { ProjectFeatures } from '@/components/sections/project/ProjectFeatures'
import { ProjectGallery } from '@/components/sections/project/ProjectGallery'
import { ProjectNext } from '@/components/sections/project/ProjectNext'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { HeroLight } from '@/components/ui/HeroLight'
import { Label } from '@/components/ui/Label'
import { projects } from '@/data/projects'
import { PROJECT_PAGE } from '@/data/projectPage'

function NotFound() {
  const copy = PROJECT_PAGE.notFound

  return (
    <section aria-labelledby="not-found-title" className="relative overflow-x-clip">
      <HeroLight />

      <div className="section-y gutter relative mx-auto flex max-w-content flex-col items-start gap-5">
        <Label tone="accent">{copy.label}</Label>
        {/* pb-4: il gradiente colora solo il riquadro e taglierebbe le discendenti */}
        <h1 id="not-found-title" className="text-grad-front m-0 -mb-4 self-stretch pb-4 text-display">
          {copy.title}
        </h1>
        <p className="m-0 max-w-measure text-body-lg text-ink-soft">{copy.text}</p>
        <ArrowLink as={Link} to="/">
          {copy.back}
        </ArrowLink>
      </div>
    </section>
  )
}

export function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  return (
    <PageShell>
      {project ? (
        <>
          <ProjectHero project={project} />
          {(project.overview || project.challenge || project.solution) && <ProjectOverview project={project} />}
          {project.features?.length > 0 && <ProjectFeatures features={project.features} />}
          {project.gallery?.length > 0 && <ProjectGallery title={project.title} images={project.gallery} />}
          <ProjectNext />
        </>
      ) : (
        <NotFound />
      )}
    </PageShell>
  )
}
