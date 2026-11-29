import { FORMSPREE_ENDPOINT } from '@/constants/site'

/**
 * Controlli e invio del modulo contatti, senza React. Qui ci sono solo
 * codici: i testi per l'utente stanno in data/home.js.
 */

/** I campi da controllare, nell'ordine in cui compaiono. */
export const CONTACT_FIELDS = ['name', 'email', 'message']

/* Qualcosa, una @, poi almeno due parti separate da un punto. Niente spazi */
const EMAIL_SHAPE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

/* Oltre questo tempo l'invio si considera fallito */
const TIMEOUT = 15000

function checkEmail(email) {
  const at = email.indexOf('@')
  if (at === -1) return 'noAt'
  if (at === 0) return 'noName'

  const domain = email.slice(at + 1)
  if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) return 'noDomain'

  return EMAIL_SHAPE.test(email) ? null : 'invalid'
}

/** Il codice dell'errore di un campo, o null se va bene. */
export function checkField(name, value) {
  const text = value.trim()
  if (!text) return 'empty'
  return name === 'email' ? checkEmail(text) : null
}

/**
 * Invia il modulo a Formspree e dice com'è andata:
 *
 * - "sent"    → Formspree ha accettato il messaggio
 * - "email"   → ha rifiutato l'indirizzo email
 * - "limit"   → troppi invii
 * - "server"  → qualsiasi altro errore
 * - "network" → nessuna risposta: rete assente o troppo lenta
 *
 * I messaggi di Formspree sono in inglese: si leggono solo per capire
 * quale campo ha rifiutato.
 */
export async function sendMessage(data) {
  let response
  try {
    response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: AbortSignal.timeout(TIMEOUT),
    })
  } catch {
    return 'network'
  }

  if (response.ok) return 'sent'
  if (response.status === 429) return 'limit'

  const body = await response.json().catch(() => null)
  const errors = Array.isArray(body?.errors) ? body.errors : []
  return errors.some((error) => error?.field === 'email') ? 'email' : 'server'
}
