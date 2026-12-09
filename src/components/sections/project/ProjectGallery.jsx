import { MediaFrame } from '@/components/ui/MediaFrame'
import { PROJECT_PAGE } from '@/data/projectPage'
import { SectionTitle } from './SectionTitle'

const COPY = PROJECT_PAGE.gallery

/** images: [{ src, alt }]; senza alt si ripiega su "<titolo>, schermata N" */
export function ProjectGallery({ title, images }) {
  return (
    <section aria-labelledby="gallery-title" className="section-y gutter relative mx-auto max-w-content">
      <SectionTitle id="gallery-title">{COPY.title}</SectionTitle>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14">
        {images.map(({ src, alt }, i) => (
          <MediaFrame key={src} src={src} alt={alt || `${title}, schermata ${i + 1}`} />
        ))}
      </div>
    </section>
  )
}
