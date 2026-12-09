/**
 * Testi della home. I componenti in components/sections/home leggono
 * solo da qui: per cambiare il copy non serve toccare il JSX.
 */

export const HERO = {
  label: 'Nicolas Brazzo, portfolio',
  role: 'Web Developer',
  roleAccent: 'Frontend',
  title: 'Portfolio',
  portraitLabel: 'Ritratto di Nicolas Brazzo composto da caratteri ASCII',
}

export const CLAIM = {
  title: 'Partendo dal design realizzo siti web e applicazioni fatte per durare nel tempo',
  robotLabel: 'Mano robotica in caratteri ASCII, il codice',
  humanLabel: 'Mano umana in caratteri ASCII, il design',
  ctaPrimary: 'Conosciamoci',
  ctaSecondary: 'Vedi i progetti',
}

export const PROJECTS_SECTION = {
  title: 'Progetti selezionati',
  lead: 'Un sito per un cliente vero, uno strumento che analizza il design dei siti e una dashboard sui dati della NASA: dal frontend al backend.',
  cta: 'Apri il caso studio',
  placeholder: 'Anteprima in arrivo',
  specLabels: { year: 'Anno', stack: 'Stack' },
}

export const SKILLS_SECTION = {
  title: 'Stack di sviluppo',
  horseLabel: 'Cavallo impennato in caratteri ASCII',
  lead: 'Le tecnologie con cui lavoro ogni giorno, quelle che uso con sicurezza e quelle che sto imparando.',
}

export const JOURNEY_SECTION = {
  title: 'Chi sono',
  hint: 'Scorri',
  photoPlaceholder: 'Foto in arrivo',
}

export const CONTACT_SECTION = {
  title: ['Cerchi uno sviluppatore?', 'Parliamone'],
  status: 'Aperto a ruoli da developer in sede, ibridi o da remoto. Posso iniziare 30 giorni dopo il colloquio.',
  emailLabel: 'Email',
  copyLabels: { copy: 'Copia', copied: 'Copiata', what: "l'email", done: 'Email copiata' },
  socialsLabel: 'Trovami su',
  form: {
    label: 'Modulo di contatto',
    fields: {
      name: { label: 'Nome', placeholder: 'Il tuo nome' },
      email: { label: 'Email', placeholder: 'La tua email' },
      message: { label: 'Messaggio', placeholder: 'Di cosa vuoi parlare?' },
    },
    submit: 'Invia messaggio',
    sending: 'Invio in corso…',
    successTitle: 'Grazie per avermi scritto.',
    successText: 'Ho ricevuto il tuo messaggio, ti rispondo il prima possibile.',
    /* Le chiavi sono i codici di lib/contactForm.js */
    errors: {
      name: { empty: 'Scrivi il tuo nome, così so come chiamarti.' },
      email: {
        empty: 'Scrivi la tua email, così posso risponderti.',
        noAt: 'Manca la @, per esempio nome@gmail.com.',
        noName: 'Manca la parte prima della @, per esempio nome@gmail.com.',
        noDomain: 'Manca il dominio dopo la @, per esempio nome@gmail.com.',
        invalid: "Controlla l'email: dev'essere come nome@gmail.com, senza spazi.",
      },
      message: { empty: 'Scrivi un messaggio: bastano due righe.' },
    },
    failures: {
      limit: 'Troppi invii in poco tempo. Riprova tra qualche minuto',
      server: 'Il messaggio non è partito. Riprova tra qualche minuto',
      network: "Non riesco a confermare l'invio. Controlla la connessione e riprova",
    },
    /* Chiude ogni errore d'invio, seguito dall'indirizzo email */
    writeMe: ', oppure scrivimi a ',
    /* Sotto il pulsante: l'informativa va data quando si raccolgono i dati */
    privacy: { text: 'Uso i tuoi dati solo per risponderti. ', link: 'Leggi la privacy policy' },
  },
}
