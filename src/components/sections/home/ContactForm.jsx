import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Check, Send } from 'lucide-react'
import { cx } from '@/lib/cx'
import { useContactForm } from '@/hooks/useContactForm'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { FormError } from '@/components/ui/FormError'
import { EMAIL } from '@/constants/site'
import { CONTACT_SECTION } from '@/data/home'

const COPY = CONTACT_SECTION.form

/* Premere "Invia" non toglie il focus al campo: il suo errore, comparendo,
   sposterebbe il pulsante sotto il mouse e il clic andrebbe perso. I campi
   si controllano comunque all'invio. */
const keepFocus = (event) => event.preventDefault()

/** Perché l'invio è fallito e cosa fare: riprovare o scrivere all'email. */
function Failure({ reason }) {
  return (
    <FormError>
      {COPY.failures[reason]}
      {COPY.writeMe}
      <a href={`mailto:${EMAIL}`} className="font-semibold wrap-anywhere underline underline-offset-2">
        {EMAIL}
      </a>
      .
    </FormError>
  )
}

/**
 * La conferma. Riceve il focus, così gli screen reader la leggono. Il
 * contorno non serve: non è un controllo.
 */
function Sent() {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.focus()
  }, [])

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="col-start-1 row-start-1 flex flex-col items-start justify-center gap-3 outline-hidden"
    >
      <Check aria-hidden="true" className="size-6 text-lavender" />
      <h3 className="m-0 text-heading text-ink-bright">{COPY.successTitle}</h3>
      <p className="m-0 text-body-lg text-ink-soft">{COPY.successText}</p>
    </div>
  )
}

/** Il modulo nel pannello di vetro, collegato a Formspree. */
export function ContactForm() {
  const { errors, status, formProps } = useContactForm()
  const sending = status === 'sending'
  const sent = status === 'sent'

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    label: COPY.fields[name].label,
    placeholder: COPY.fields[name].placeholder,
    error: COPY.errors[name][errors[name]],
    required: true,
    readOnly: sending,
  })

  return (
    <div className="glass edge-light grid rounded-xl p-6 sm:p-8">
      {/* Dopo l'invio il modulo resta, invisibile, per non cambiare l'altezza
          del pannello. La conferma sta nella stessa cella della griglia. */}
      <form
        noValidate
        aria-label={COPY.label}
        className={cx('col-start-1 row-start-1 flex min-w-0 flex-col gap-5', sent && 'invisible')}
        {...formProps}
      >
        {/* Campo antispam di Formspree: chi lo compila è un bot */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Field {...field('name')} autoComplete="name" />
          <Field {...field('email')} type="email" autoComplete="email" />
        </div>
        <Field {...field('message')} multiline rows={5} autoComplete="off" />

        {/* Il contenitore c'è sempre, così l'errore viene annunciato */}
        <div role="alert" className="empty:hidden">
          {COPY.failures[status] && <Failure reason={status} />}
        </div>

        <Button
          type="submit"
          icon={sending ? undefined : Send}
          aria-disabled={sending}
          onMouseDown={keepFocus}
          className="mt-1 self-start aria-disabled:cursor-wait aria-disabled:opacity-60"
        >
          {sending ? COPY.sending : COPY.submit}
        </Button>

        <p className="m-0 text-meta text-ink-faint">
          {COPY.privacy.text}
          <Link to="/privacy" className="text-lavender-text underline underline-offset-2">
            {COPY.privacy.link}
          </Link>
          .
        </p>
      </form>

      {sent && <Sent />}
    </div>
  )
}
