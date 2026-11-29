import { useRef } from 'react'
import { ASCII_SIGNAL } from '@/lib/ascii'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { AsciiFigure } from '@/components/ui/AsciiFigure'
import { CopyChip } from '@/components/ui/CopyChip'
import { Label } from '@/components/ui/Label'
import { Spark } from '@/components/ui/Spark'
import { Status } from '@/components/ui/Status'
import { EMAIL, SOCIAL_LINKS } from '@/constants/site'
import { CONTACT_SECTION } from '@/data/home'
import { ContactForm } from './ContactForm'

const COPY = CONTACT_SECTION

/** Il campo segnale e la luce in basso, dietro a tutto. Decorativi. */
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-page">
      <div className="halo absolute -right-1/10 bottom-0 h-4/5 w-7/10 opacity-85" />
      <div className="absolute aspect-square mask-radial-closest-side mask-radial-from-55% mask-radial-to-100% opacity-30 max-md:top-0 max-md:-right-2/5 max-md:w-6/5 md:top-8 md:-right-3/50 md:w-27/50 md:max-w-190 md:opacity-40 lg:top-14">
        <AsciiFigure source={ASCII_SIGNAL} layout="field" step={13} />
      </div>
    </div>
  )
}

function Title() {
  return (
    <h2 id="contact-title" className="m-0 text-display">
      {/* pb-4: l'interlinea è più bassa delle lettere e il gradiente colora
          solo il riquadro, quindi taglierebbe le p */}
      <span className="text-grad-front -mb-4 block pb-4">{COPY.title[0]}</span>{' '}
      <span className="text-grad-accent relative inline-block pb-2">
        {COPY.title[1]}
        <span className="sr-only">.</span>
        <Spark size="period" />
      </span>
    </h2>
  )
}

/* Dopo aver selezionato l'email col mouse, rilasciarlo non apre la posta.
   detail è 0 quando il clic arriva dalla tastiera: lì il link si apre sempre. */
const ignoreSelection = (event) => {
  const selection = window.getSelection()
  const selected = !selection.isCollapsed && selection.containsNode(event.currentTarget, true)
  if (event.detail > 0 && selected) event.preventDefault()
}

function Email() {
  const ref = useRef(null)

  return (
    <div className="flex flex-col gap-1">
      <Label as="p" className="m-0">
        {COPY.emailLabel}
      </Label>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {/* draggable e select-text: senza, il mouse trascinerebbe il link
            invece di selezionare il testo */}
        <a
          ref={ref}
          href={`mailto:${EMAIL}`}
          draggable={false}
          onClick={ignoreSelection}
          className="relative inline-flex min-h-11 items-center text-list wrap-anywhere text-ink-bright select-text no-underline after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-lavender after:transition after:duration-300 hover:after:scale-x-100"
        >
          {EMAIL}
        </a>
        <CopyChip text={EMAIL} targetRef={ref} labels={COPY.copyLabels} />
      </div>
    </div>
  )
}

function Socials() {
  return (
    <div className="flex flex-col gap-1">
      <Label as="p" className="m-0">
        {COPY.socialsLabel}
      </Label>
      <div className="flex flex-wrap gap-x-7 gap-y-2">
        {SOCIAL_LINKS.map(({ label, href }) => (
          <ArrowLink key={label} variant="out" href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </ArrowLink>
        ))}
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <section id="contatti" aria-labelledby="contact-title" className="relative overflow-x-clip">
      <Backdrop />

      <div className="section-y gutter relative mx-auto max-w-content">
        <Title />

        {/* Colonne in proporzione 1 : 1,15 (20 : 23), come le righe dei progetti */}
        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-start lg:mt-24 lg:gap-18">
          <div className="over-figure flex flex-col gap-9 md:min-w-0 md:flex-20">
            <Status className="max-w-110">{COPY.status}</Status>
            <Email />
            <Socials />
          </div>
          {/* Il contenitore serve alla proporzione: il padding del pannello la falserebbe */}
          <div className="md:min-w-0 md:flex-23">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
