/** Chi sono: presentazione e capitoli della storia. */

import { Euro, Moon, TrainFront } from 'lucide-react'

export const JOURNEY_INTRO = [
  {
    before: "Oggi lavoro come sviluppatore in un'azienda software, dove mi occupo soprattutto di ",
    strong: 'interfacce',
    after: ', e nel frattempo completo il percorso ITS da Web Developer.',
  },
  { before: 'Ci sono arrivato da autodidatta, e non per la strada più dritta.' },
]

/**
 * Un capitolo per ogni nodo della strada (vedi lib/road.js).
 *
 * - turn  → "Imprevisto" o "Svolta": cambia anche il nodo
 * - photo → { inList, src, alt }. Senza `src` resta il segnaposto.
 *           `inList`: si vede anche nella versione verticale. Nella strada
 *           la foto compare solo se il nodo ha le sue misure
 */
export const CHAPTERS = [
  {
    period: '2022',
    title: 'Primi passi',
    text: 'Inizio a programmare a scuola, quasi per gioco: HTML, CSS e PHP. È lì che scatta qualcosa.',
    photo: { inList: false },
  },
  {
    period: '2023',
    turn: 'Imprevisto',
    title: 'Il lavoro sbagliato',
    text: 'Finisco in un settore che non mi appartiene. Lo capisco presto, ma il codice non lo mollo.',
    photo: { inList: true },
  },
  {
    period: '2023 — 24',
    title: 'Il secondo turno',
    figure: { value: '3–4h', caption: 'di studio ogni sera' },
    text: 'Finito il lavoro ricomincio: JavaScript, SQL, Python. Un secondo turno che nessuno mi chiedeva.',
  },
  {
    period: '2024',
    turn: 'Svolta',
    title: 'Cambio strada',
    text: "Capito che quel lavoro non era la mia strada, cerco un'alternativa e mi butto sull'ITS. Lascio il lavoro e torno a scuola.",
    photo: { inList: false },
  },
  {
    period: '2024 — 25',
    turn: 'Imprevisto',
    title: 'Il prezzo della scelta',
    items: [
      { icon: Euro, text: 'Meno entrate, conti da far tornare' },
      { icon: TrainFront, text: 'Ogni giorno lunghi spostamenti in treno' },
      { icon: Moon, text: 'La stanchezza a fine giornata' },
    ],
    photo: { inList: true },
  },
  {
    period: '2025 — oggi',
    title: 'ITS e frontend',
    text: "Scopro frontend e design, e inizio a lavorare in un'azienda software, soprattutto sulle interfacce.",
    photo: { inList: true },
  },
  {
    period: 'Prossima tappa',
    title: 'Un team dove crescere',
    text: 'Cerco un team dove portare questa curiosità ogni giorno.',
    cta: { label: 'Conosciamoci', href: '#contatti' },
  },
]
