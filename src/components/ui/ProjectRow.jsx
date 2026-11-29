import { useId } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLink } from './ArrowLink'
import { Label } from './Label'
import { MediaFrame } from './MediaFrame'
import { SpecList } from './SpecList'

/**
 * Riga di un progetto: anteprima a sinistra e informazioni a destra, in
 * proporzione 1,15 : 1 (23 : 20). Sotto md l'immagine va sopra il testo.
 * All'hover della riga la cornice si alza e l'immagine si ingrandisce.
 *
 * - tag      → categoria, come etichetta accesa
 * - specs    → solo Anno e Stack: [{ label, value }]
 * - image    → null mostra il segnaposto con il testo `placeholder`
 * - imageAlt → descrive cosa si vede nell'immagine
 * - to, cta  → indirizzo e testo del link al caso studio
 */
export function ProjectRow({ title, tag, description, specs, image, imageAlt, placeholder, to, cta }) {
  const titleId = useId()

  return (
    <article
      aria-labelledby={titleId}
      className="group/project flex flex-col gap-7 border-t border-line py-10 last:border-b md:flex-row md:items-center md:gap-10 lg:gap-18 lg:py-18"
    >
      <div className="md:min-w-0 md:flex-23">
        <MediaFrame
          src={image}
          alt={imageAlt}
          placeholder={placeholder}
          className="transition duration-500 ease-frame group-hover/project:border-lavender-faint group-hover/project:shadow-frame-hover motion-safe:group-hover/project:-translate-y-1"
          imageClassName="transition duration-500 ease-frame motion-safe:group-hover/project:media-zoom"
        />
      </div>

      <div className="flex flex-col items-start gap-5 md:min-w-0 md:flex-20">
        <Label tone="accent">{tag}</Label>
        {/* Il gradiente colora solo il riquadro: pb-2 salva la g e la y, e
            self-stretch l'ultima lettera, che il tracking negativo farebbe uscire */}
        <h3 id={titleId} className="text-grad-front m-0 -mb-2 self-stretch pb-2 text-title">
          {title}
        </h3>
        <p className="m-0 max-w-115 text-body-lg text-ink-soft">{description}</p>
        <SpecList items={specs} />
        <ArrowLink as={Link} to={to}>
          <span>
            {cta}
            <span className="sr-only"> di {title}</span>
          </span>
        </ArrowLink>
      </div>
    </article>
  )
}
