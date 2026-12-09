import { AiTools } from '@/components/ui/AiTools'
import { AsciiFigure } from '@/components/ui/AsciiFigure'
import { BackdropTitle } from '@/components/ui/BackdropTitle'
import { ToolList } from '@/components/ui/ToolList'
import { SKILLS_SECTION } from '@/data/home'
import { AI_TOOLS, STACK_TIERS } from '@/data/skills'
import horse from '@/assets/ascii/cavallo.webp'

/* Si tiene la parte alta dell'immagine: le zampe posteriori sfumano */
const HORSE_FIT = { keep: 0.74 }

/**
 * Il cavallo dietro i testi. Da md in su sta tra le due colonne: il
 * riquadro parte dal 12%, quindi il suo centro è al 56% della sezione.
 * La maschera lo abbassa dietro i testi. Sotto md è centrato e tutto
 * più spento, perché i testi lo coprono per intero.
 */
function Horse() {
  return (
    <div className="pointer-events-none absolute inset-x-0 max-md:top-1/2 max-md:aspect-24/25 max-md:max-h-full max-md:w-full max-md:-translate-y-1/2 md:-top-1/50 md:-bottom-6/25">
      <div aria-hidden="true" className="halo absolute inset-x-3/10 inset-y-1/10 opacity-60" />
      <div className="absolute inset-0 max-md:mask-b-from-66% max-md:opacity-30 md:figure-mask">
        <div className="absolute inset-y-0 right-0 left-0 md:left-3/25">
          <AsciiFigure
            source={horse}
            ramp="backdrop"
            layout="figure"
            step={4}
            fit={HORSE_FIT}
            label={SKILLS_SECTION.horseLabel}
          />
        </div>
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="section-y relative mx-auto max-w-page pt-20"
    >
      <BackdropTitle id="stack-title">{SKILLS_SECTION.title}</BackdropTitle>

      <div className="relative mt-8 md:min-h-140 lg:mt-12 xl:min-h-175">
        <Horse />

        <div className="gutter relative mx-auto max-w-content">
          <p className="over-figure m-0 max-w-85 text-body text-ink-soft">{SKILLS_SECTION.lead}</p>

          {/* Le due colonne partono dalla stessa riga, così le linee in alto sono allineate */}
          <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-start md:justify-between lg:mt-14">
            <ToolList tiers={STACK_TIERS} className="over-figure max-w-measure md:w-13/25" />
            <AiTools title={AI_TOOLS.title} items={AI_TOOLS.items} className="md:w-11/50 md:max-w-65" />
          </div>
        </div>
      </div>
    </section>
  )
}
