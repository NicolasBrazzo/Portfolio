import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { checkField, CONTACT_FIELDS, sendMessage } from '../lib/contactForm'

/**
 * Il modulo contatti: errori dei campi e stato dell'invio.
 *
 *   const { errors, status, formProps } = useContactForm()
 *   <form noValidate {...formProps}>…</form>
 *
 * - errors → il codice d'errore di ogni campo (vedi lib/contactForm.js)
 * - status → "idle" | "sending" | "sent", oppure il motivo per cui l'invio
 *            è fallito: "limit" | "server" | "network"
 *
 * I campi si controllano quando si esce e all'invio, mai a ogni tasto. Se
 * l'invio fallisce il testo resta nei campi.
 */
export function useContactForm() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  /* I campi in cui si è scritto almeno una volta */
  const typed = useRef(new Set())

  /* flushSync: il messaggio deve esserci già quando il campo riceve il
     focus, altrimenti gli screen reader non lo leggono */
  const showErrors = (form, found) => {
    flushSync(() => {
      setErrors(found)
      setStatus('idle')
    })
    const first = CONTACT_FIELDS.find((name) => found[name])
    form.elements.namedItem(first).focus()
  }

  const onInput = ({ target }) => {
    typed.current.add(target.name)
  }

  const onBlur = ({ target }) => {
    const { name, value } = target
    if (!CONTACT_FIELDS.includes(name)) return
    /* Si è solo cambiata finestra: il campo è ancora quello attivo */
    if (document.activeElement === target) return
    /* Passare da un campo vuoto con Tab non è un errore */
    if (!value && !typed.current.has(name)) return
    setErrors((current) => ({ ...current, [name]: checkField(name, value) }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const data = new FormData(form)
    const found = Object.fromEntries(CONTACT_FIELDS.map((name) => [name, checkField(name, data.get(name))]))
    if (Object.values(found).some(Boolean)) {
      showErrors(form, found)
      return
    }

    setErrors({})
    setStatus('sending')
    const result = await sendMessage(data)

    if (result === 'email') {
      showErrors(form, { email: 'invalid' })
      return
    }
    if (result === 'sent') {
      form.reset()
      typed.current.clear()
    }
    setStatus(result)
  }

  return { errors, status, formProps: { onInput, onBlur, onSubmit } }
}
