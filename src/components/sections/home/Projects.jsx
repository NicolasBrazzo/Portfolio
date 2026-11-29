import { BackdropTitle } from '@/components/ui/BackdropTitle'
import { ProjectRow } from '@/components/ui/ProjectRow'
import { PROJECTS_SECTION } from '@/data/home'
import { projects } from '@/data/projects'

/* Nella riga bastano le tecnologie principali: la lista completa è nel caso studio */
const MAX_STACK = 4

const toSpecs = ({ year, stack }, labels) => [
  { label: labels.year, value: year },
  { label: labels.stack, value: stack.slice(0, MAX_STACK).join(' · ') },
]

export function Projects() {
  const copy = PROJECTS_SECTION

  return (
    <section
      id="progetti"
      aria-labelledby="projects-title"
      className="section-y relative mx-auto max-w-page pt-20 lg:pt-24"
    >
      <BackdropTitle id="projects-title">{copy.title}</BackdropTitle>

      <div className="gutter relative mx-auto mt-8 max-w-content lg:mt-12">
        <p className="m-0 max-w-85 text-body text-ink-soft">{copy.lead}</p>

        <div className="mt-10 lg:mt-18">
          {projects.map((project) => (
            <ProjectRow
              key={project.id}
              title={project.title}
              tag={project.tag}
              description={project.description}
              specs={toSpecs(project, copy.specLabels)}
              image={project.image}
              imageAlt={project.imageAlt}
              placeholder={copy.placeholder}
              to={`/projects/${project.id}`}
              cta={copy.cta}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
