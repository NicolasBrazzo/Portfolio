/** Chi sono: presentazione e capitoli della storia. */

import { Euro, Moon, TrainFront } from 'lucide-react'
import cambioStradaImg from '@/assets/cambio_strada.webp'
import itsImg from '@/assets/its.webp'
import lavoroSbagliatoImg from '@/assets/lavoro_sbagliato.webp'
import prezzoSceltaImg from '@/assets/prezzo_della_scelta.webp'
import primiPassiImg from '@/assets/primi_passi.webp'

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
 * - photo → { inList, src, alt, position }. Senza `src` resta il segnaposto.
 *           `position`: la parte della foto che resta nel ritaglio
 *           `inList`: si vede anche nella versione verticale. Nella strada
 *           la foto compare solo se il nodo ha le sue misure
 */
export const CHAPTERS = [
  {
    period: '2022',
    title: 'Primi passi',
    text: 'Inizio a programmare a scuola, quasi per gioco: HTML, CSS e PHP. È lì che scatta qualcosa.',
    photo: {
      inList: false,
      src: primiPassiImg,
      alt: 'Portatile con il codice di un server Express, davanti a degli appunti stampati',
      position: 'center 10%',
    },
  },
  {
    period: '2023',
    turn: 'Imprevisto',
    title: 'Il lavoro sbagliato',
    text: 'Finisco in un settore che non mi appartiene. Lo capisco presto, ma il codice non lo mollo.',
    photo: {
      inList: true,
      src: lavoroSbagliatoImg,
      alt: 'Portatile aperto sul codice, sul tavolo di cucina insieme ad altre due persone',
      position: 'center 43%',
    },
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
    photo: {
      inList: false,
      src: cambioStradaImg,
      alt: 'Portatile sulle ginocchia in treno, con il codice di un sito sullo schermo',
      position: 'center 34%',
    },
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
    photo: {
      inList: true,
      src: prezzoSceltaImg,
      alt: 'Portatile aperto in treno, accanto al finestrino',
      position: 'center 50%',
    },
  },
  {
    period: '2025 — oggi',
    title: 'ITS e frontend',
    text: "Scopro frontend e design, e inizio a lavorare in un'azienda software, soprattutto sulle interfacce.",
    photo: {
      inList: true,
      src: itsImg,
      alt: 'Quattro diplomati ITS in toga e tocco, con la sciarpa da Web Developer',
      position: 'center 38%',
    },
  },
  {
    period: 'Prossima tappa',
    title: 'Un team dove crescere',
    text: 'Cerco un team dove portare questa curiosità ogni giorno.',
    cta: { label: 'Conosciamoci', href: '#contatti' },
  },
]
