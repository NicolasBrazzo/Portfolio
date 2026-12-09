import { EMAIL, OWNER } from '@/constants/site'

/**
 * Testi della privacy policy (/privacy).
 *
 * Ogni sezione ha un titolo e dei blocchi: un paragrafo è un array di
 * pezzi, stringhe o link { text, href }; una lista è { list: [...] }, con
 * le voci scritte allo stesso modo dei paragrafi.
 *
 * Se cambia qualcosa (un servizio nuovo, i tempi di conservazione),
 * aggiorna anche `updated`.
 */

const mail = { text: EMAIL, href: `mailto:${EMAIL}` }

export const PRIVACY_PAGE = {
  back: 'Torna alla home',
  label: 'Privacy',
  title: 'Privacy policy',
  intro:
    'Questo sito è il mio portfolio. Raccoglio pochi dati, solo quelli che servono, e qui ti spiego quali sono, cosa ne faccio e come puoi chiedermi di cancellarli.',
  specs: [
    { label: 'Titolare', value: OWNER },
    { label: 'Contatto', value: EMAIL },
    { label: 'Aggiornata', value: '9 dicembre 2026' },
  ],

  sections: [
    {
      id: 'titolare',
      title: 'Chi tratta i tuoi dati',
      blocks: [
        [
          `Il titolare del trattamento sono io, ${OWNER}, come persona fisica. Per qualsiasi domanda sui tuoi dati scrivimi a `,
          mail,
          '.',
        ],
      ],
    },
    {
      id: 'dati',
      title: 'Quali dati raccolgo',
      blocks: [
        {
          list: [
            [
              'Se mi scrivi dal modulo di contatto: il tuo nome, la tua email e il messaggio. Nome, email e messaggio servono per risponderti: senza, il modulo non parte.',
            ],
            ['Se mi scrivi direttamente via email: il tuo indirizzo e quello che mi scrivi.'],
            [
              'Mentre navighi: i dati tecnici che il server registra per ogni visita, cioè indirizzo IP, browser, pagina richiesta, data e ora.',
            ],
            [
              'Statistiche di visita anonime: quante persone visitano il sito, quali pagine, da quale paese e con quale dispositivo. Non mi permettono di sapere chi sei.',
            ],
          ],
        },
        [
          "Ti chiedo di non scrivermi dati delicati, come quelli sulla salute: per risponderti non mi servono.",
        ],
      ],
    },
    {
      id: 'finalita',
      title: 'Cosa ne faccio',
      blocks: [
        {
          list: [
            [
              "Rispondo al tuo messaggio. Se mi contatti per un lavoro o una collaborazione, la base giuridica è la tua richiesta (art. 6.1.b del GDPR); negli altri casi è il mio legittimo interesse a rispondere a chi mi scrive (art. 6.1.f).",
            ],
            [
              'Tengo il sito funzionante e al sicuro, per esempio da abusi e attacchi. Lo faccio con i dati tecnici, per legittimo interesse (art. 6.1.f).',
            ],
            [
              'Capisco quali pagine vengono visitate, per migliorare il sito. Lo faccio con le statistiche anonime, per legittimo interesse (art. 6.1.f).',
            ],
          ],
        },
        [
          'Non uso i tuoi dati per pubblicità, newsletter o profilazione, non prendo decisioni automatiche su di te e non li vendo a nessuno.',
        ],
      ],
    },
    {
      id: 'servizi',
      title: 'A chi li affido',
      blocks: [
        ['Per far funzionare il sito uso tre servizi esterni, che trattano i dati per mio conto:'],
        {
          list: [
            [
              'Formspree, Inc. riceve i messaggi del modulo, li conserva nel suo archivio e me li inoltra via email. ',
              { text: 'Privacy di Formspree', href: 'https://formspree.io/legal/privacy-policy/' },
            ],
            [
              'Vercel Inc. ospita il sito, registra i dati tecnici e fornisce le statistiche anonime (Vercel Web Analytics). ',
              { text: 'Privacy di Vercel', href: 'https://vercel.com/legal/privacy-policy' },
            ],
            [
              'Google gestisce la casella Gmail in cui ricevo i messaggi. ',
              { text: 'Privacy di Google', href: 'https://policies.google.com/privacy' },
            ],
          ],
        },
        [
          "Formspree e Vercel hanno sede negli Stati Uniti, e anche Google può trattare dati fuori dall'Unione europea. Il trasferimento avviene con le garanzie previste dal GDPR (artt. 45 e 46): il Data Privacy Framework UE-USA o le clausole contrattuali standard approvate dalla Commissione europea.",
        ],
        ['Non comunico i tuoi dati a nessun altro, salvo che me lo imponga la legge.'],
      ],
    },
    {
      id: 'conservazione',
      title: 'Per quanto tempo',
      blocks: [
        {
          list: [
            [
              "Messaggi: li tengo finché serve per la nostra conversazione e al massimo 24 mesi dall'ultimo scambio, poi li cancello da Formspree e dalla mia casella email. Se me lo chiedi, li cancello prima.",
            ],
            ['Dati tecnici: Vercel li conserva per un periodo breve, secondo la sua privacy policy.'],
            [
              "Statistiche: sono anonime e aggregate. Vercel Web Analytics riconosce una visita con un codice che cambia ogni giorno e poi viene scartato, quindi non resta nulla che ti identifichi.",
            ],
          ],
        },
      ],
    },
    {
      id: 'cookie',
      title: 'Cookie',
      blocks: [
        [
          "Questo sito non usa cookie e non salva nulla nel tuo browser. Le statistiche funzionano senza cookie e i caratteri tipografici sono ospitati sul sito stesso, non su servizi esterni. Per questo non trovi un banner per il consenso.",
        ],
        [
          'Se apri un link verso un altro sito (GitHub, LinkedIn o i progetti che ho realizzato), da lì valgono le regole di quel sito.',
        ],
      ],
    },
    {
      id: 'diritti',
      title: 'I tuoi diritti',
      blocks: [
        [
          'Puoi chiedermi in ogni momento di vedere i dati che ho su di te, di correggerli, di cancellarli, di limitarne l\'uso, di riceverli in un formato leggibile da un computer o di smettere di usarli (artt. 15–21 del GDPR). Scrivimi a ',
          mail,
          ': ti rispondo entro un mese.',
        ],
        [
          'Se pensi che tratti i tuoi dati in modo scorretto, puoi fare reclamo al ',
          { text: 'Garante per la protezione dei dati personali', href: 'https://www.garanteprivacy.it' },
          '.',
        ],
      ],
    },
    {
      id: 'minori',
      title: 'Minori',
      blocks: [
        [
          'Il modulo non è pensato per chi ha meno di 14 anni. Se hai meno di 14 anni, chiedi a un genitore di scrivermi al posto tuo.',
        ],
      ],
    },
    {
      id: 'modifiche',
      title: 'Modifiche',
      blocks: [
        [
          'Se cambio il modo in cui tratto i dati, per esempio aggiungendo un servizio, aggiorno questa pagina e la data in alto.',
        ],
      ],
    },
  ],
}
