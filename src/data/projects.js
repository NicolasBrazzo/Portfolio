// Design X-Ray
import xrayCover from "../assets/projects/design-x-ray/design-x-ray-analisi-design-system-sito-web.webp";
import xrayPalette from "../assets/projects/design-x-ray/design-x-ray-palette-colori-python-org.webp";
import xrayTokens from "../assets/projects/design-x-ray/design-x-ray-token-colore-ruoli-scale.webp";
import xrayFonts from "../assets/projects/design-x-ray/design-x-ray-font-tipografia.webp";
import xrayTextStyles from "../assets/projects/design-x-ray/design-x-ray-stili-di-testo.webp";
// Futura
import futuraCover from "../assets/projects/futura/futura-srl-sito-partner-zucchetti-roma.webp";
import futuraFiscali from "../assets/projects/futura/futura-srl-gestionali-fiscali-professionisti.webp";
import futuraCertificazioni from "../assets/projects/futura/futura-srl-certificazioni-zucchetti.webp";
import futuraCloud from "../assets/projects/futura/futura-srl-servizi-cloud.webp";
import futuraContatti from "../assets/projects/futura/futura-srl-contatti-footer.webp";
// NASA NEO Dashboard
import neoCover from "../assets/projects/nasa-neo-dashboard/nasa-neo-dashboard-radar-asteroidi.webp";
import neoLista from "../assets/projects/nasa-neo-dashboard/nasa-neo-dashboard-lista-asteroidi-filtri.webp";
import neoDettaglio from "../assets/projects/nasa-neo-dashboard/nasa-neo-dashboard-dettaglio-asteroide.webp";
import neoStatistiche from "../assets/projects/nasa-neo-dashboard/nasa-neo-dashboard-statistiche.webp";
import neoGrafici from "../assets/projects/nasa-neo-dashboard/nasa-neo-dashboard-grafici-distanza-dimensioni.webp";

/**
 * Dati dei progetti. Ogni progetto ha una card in home e una pagina
 * di dettaglio su /projects/:id.
 *
 * Campi base (card):
 * - id           → slug univoco, usato nell'URL /projects/:id
 * - title        → nome del progetto
 * - tag          → parola in corsivo accanto al titolo (es. "lettura")
 * - role         → il tuo ruolo (es. "Frontend Developer", "UI/UX + Dev")
 * - description  → breve descrizione (2-3 righe max)
 * - stack        → array di tecnologie usate
 * - liveUrl      → link al sito live (null se non disponibile)
 * - repoUrl      → link al repo GitHub (null se privato)
 * - image        → immagine importata da src/assets (null = placeholder)
 * - imageAlt     → descrive cosa si vede nell'immagine (serve solo se c'è image)
 * - featured     → true = mostrato in evidenza
 *
 * Campi pagina di dettaglio:
 * - year         → anno del progetto
 * - duration     → durata stimata del progetto
 * - client       → cliente o "Personale" / "Team"
 * - overview     → testo introduttivo lungo (1-2 paragrafi)
 * - challenge    → contesto/problema affrontato
 * - solution     → approccio e soluzione adottata
 * - features     → array di feature chiave [{ title, description }]
 * - gallery      → immagini extra per la galleria [{ src, alt }]
 */

export const projects = [
  {
    id: "design_x_ray",
    title: "Design X-Ray",
    tag: "design system",
    role: "Full Stack Developer",
    description:
      "Incolli l'indirizzo di una pagina pubblica e Design X-Ray la apre in un browser vero per ricostruirne il design system: colori con il loro ruolo, tipografia, spaziature, raggi, ombre e breakpoint.",
    stack: ["TypeScript", "Playwright", "React", "Express", "Node.js", "Tailwind CSS", "Docker"],
    liveUrl: "https://designxray.up.railway.app/",
    repoUrl: "https://github.com/NicolasBrazzo/Design_XRAY",
    image: xrayCover,
    imageAlt: "Home di Design X-Ray: il campo in cui incollare l'indirizzo del sito da analizzare",
    featured: true,
    year: "2026",
    duration: "4 settimane",
    client: "Progetto personale",
    overview:
      "Design X-Ray fa la radiografia di un sito. Apre la pagina in Chromium con Playwright, scorre fino in fondo, legge lo stile che il browser applica davvero a ogni elemento visibile e lo trasforma in un design system: palette con i ruoli, scale di colore, font, stili di testo, spaziature, raggi, ombre e breakpoint. Dove il sito usa variabili CSS, i token prendono il loro nome. Con questo progetto ho imparato a usare Playwright non per i test, ma come libreria per leggere le pagine.",
    challenge:
      "Gli strumenti che esistono elencano i valori scritti nei fogli di stile, comprese le regole che non si applicano mai, e non li interpretano: dicono che una pagina usa 63 colori, non quale è il primario e quali formano la scala dei grigi. Lo stile calcolato dal browser, invece, perde i nomi: var(--primary) diventa un valore rgb qualsiasi. In più, un server che apre indirizzi scelti da sconosciuti può essere usato per raggiungere la sua rete interna.",
    solution:
      "Leggo tutte e due le fonti: lo stile calcolato di ogni elemento, per sapere cosa si vede e quanto, e i fogli di stile già scaricati dal browser, analizzati con css-tree, per recuperare i nomi delle variabili. I colori semitrasparenti vengono composti sullo sfondo che hanno dietro e quelli che l'occhio non distingue diventano un solo token. Il motore è separato dall'interfaccia: la stessa funzione la usano la riga di comando, l'API in Express e i test, che girano senza internet su pagine salvate.",
    features: [
      {
        title: "Ruoli con le prove",
        description:
          "Ogni colore riceve un ruolo (sfondo, superficie, testo, testo secondario, bordo, primario) dedotto da dove e quanto è usato. Il report mostra le prove e quanto è sicura la deduzione: alta, media o bassa.",
      },
      {
        title: "Il font disegnato davvero",
        description:
          "La tipografia conta solo gli elementi con testo proprio e mostra il font che il browser ha disegnato, non solo quello chiesto dal CSS. Gli stili di testo uniscono dimensione, peso, interlinea e spaziatura, dai titoli alle didascalie.",
      },
      {
        title: "Al sicuro dagli indirizzi interni",
        description:
          "Ogni richiesta del browser passa da un piccolo proxy che controlla l'indirizzo e si collega proprio a quello: una pagina che reindirizza verso la rete interna viene bloccata, anche se il DNS cambia risposta tra il controllo e la connessione.",
      },
    ],
    gallery: [
      { src: xrayPalette, alt: "Design X-Ray analizza python.org: i colori di sfondi, testi e bordi in tre barre proporzionali" },
      { src: xrayTokens, alt: "Design X-Ray: i colori raccolti in token con il ruolo stimato e le scale per tonalità" },
      { src: xrayFonts, alt: "Design X-Ray: i font usati da python.org, con pesi e numero di elementi" },
      { src: xrayTextStyles, alt: "Design X-Ray: gli stili di testo di python.org, da H1 alle didascalie" },
    ],
  },
  {
    id: "futura",
    title: "Futura",
    tag: "partner Zucchetti",
    role: "Frontend Developer",
    description:
      "Il sito di Futura, azienda di Roma partner di Zucchetti che offre software, cloud e consulenza a studi professionali e aziende. L'ho realizzato con due collaboratori per un cliente reale: ho definito io le regole di stile che tutto il team ha seguito.",
    stack: ["Next.js", "React", "PHP", "Aruba"],
    liveUrl: "https://www.futura-srl.it/",
    repoUrl: null,
    image: futuraCover,
    imageAlt: "Home del sito di Futura: Soluzioni, Tecnologia e Consulenza per Professionisti e Aziende",
    featured: true,
    year: "2026",
    duration: "4 mesi",
    client: "Futura Srl, Roma",
    overview:
      "Futura è un'azienda di Roma, partner certificato di Zucchetti, che porta a studi professionali e aziende i gestionali Zucchetti, i servizi cloud e la consulenza per usarli. Insieme a due collaboratori ho realizzato il nuovo sito: dalla home alle sezioni per professionisti e aziende, fino al cloud, alle certificazioni e alla richiesta di una demo.",
    challenge:
      "Futura offre molti prodotti diversi a due pubblici con esigenze lontane: da una parte commercialisti e studi professionali, dall'altra le aziende. Il sito doveva far trovare a ciascuno le soluzioni giuste e dare all'azienda un'immagine tecnologica e affidabile. In più eravamo in tre a costruire le pagine in parallelo: senza regole comuni, ogni sezione avrebbe avuto uno stile diverso.",
    solution:
      "Ho definito lo stile generale del sito, con regole fisse che gli altri due hanno adottato: così pagine scritte da tre persone sembrano fatte da una sola. Poi ho sviluppato in Next.js le pagine che mi erano state affidate. La navigazione è divisa per pubblico, i prodotti sono raccolti in pagine a schede e il sito è pubblicato su Aruba, dove il modulo di contatto passa da uno script PHP.",
    features: [
      {
        title: "Regole di stile condivise",
        description:
          "Le regole su cui si regge tutto il sito le ho scritte io, e il team le ha seguite in ogni pagina. È il motivo per cui il sito risulta coerente anche se l'abbiamo costruito in tre.",
      },
      {
        title: "Un percorso per ogni pubblico",
        description:
          "Professionisti e aziende hanno ciascuno la propria sezione, con i gestionali Zucchetti pensati per il loro lavoro e una scheda per ogni soluzione.",
      },
      {
        title: "Il contatto sempre a un passo",
        description:
          "Ogni pagina si chiude con un invito a contattare Futura o a richiedere una demo. Il modulo è gestito da uno script PHP, pubblicato su Aruba insieme al sito.",
      },
    ],
    gallery: [
      { src: futuraFiscali, alt: "Sito di Futura: la pagina dei gestionali fiscali Zucchetti per i professionisti, con le schede dei prodotti" },
      { src: futuraCertificazioni, alt: "Sito di Futura: la pagina delle certificazioni Zucchetti" },
      { src: futuraCloud, alt: "Sito di Futura: i servizi di Futura Cloud, dal monitoraggio dei server ai backup" },
      { src: futuraContatti, alt: "Sito di Futura: l'invito a contattare l'azienda e il footer con i recapiti" },
    ],
  },
  {
    id: "nasa-neo-dashboard",
    title: "NASA NEO Dashboard",
    tag: "asteroidi",
    role: "Full Stack Developer",
    description:
      "Una dashboard che segue gli asteroidi che passano vicino alla Terra, con i dati della NASA e un radar disegnato a mano in SVG. Mi sono piazzato settimo nella challenge per cui l'ho realizzata.",
    stack: ["Next.js", "Python", "FastAPI", "Recharts", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://nasa-neo-dashboard-brz.vercel.app/",
    repoUrl: "https://github.com/NicolasBrazzo/NASA-NEO-Dashboard",
    image: neoCover,
    imageAlt: "NASA NEO Dashboard: i 44 asteroidi della settimana e il radar che li mostra attorno alla Terra",
    featured: true,
    year: "2026",
    duration: "3 settimane",
    client: "Challenge Arkemis, 7° posto",
    overview:
      "Ho realizzato la NASA NEO Dashboard per la challenge di Arkemis e Il Programmatore Ignorante. Mostra gli asteroidi che passano vicino alla Terra: il riepilogo della settimana, la lista completa con filtri, la scheda di ogni asteroide e le statistiche su un periodo a scelta. Il frontend in Next.js non chiama mai direttamente la NASA: passa da un backend in Python con FastAPI, così la chiave API resta privata.",
    challenge:
      "L'API della NASA restituisce al massimo 7 giorni di dati per richiesta e ha un limite di chiamate severo. I dati poi sono numeri grezzi: distanze in chilometri e diametri stimati che da soli non dicono quanto un asteroide sia vicino o grande. Serviva un backend che nascondesse questi limiti e un'interfaccia che rendesse i dati leggibili a colpo d'occhio.",
    solution:
      "Il backend spezza ogni intervallo in blocchi da 7 giorni, unisce i risultati e toglie gli asteroidi ripetuti. Una cache in memoria con scadenza di un'ora evita di richiamare la NASA per le stesse date. Timeout, limite di chiamate e asteroidi inesistenti diventano errori precisi che il frontend trasforma in messaggi chiari. Il radar invece l'ho disegnato in SVG: con Recharts non ottenevo l'aspetto da schermo radar che cercavo.",
    features: [
      {
        title: "Radar degli avvicinamenti",
        description:
          "Ogni asteroide della settimana è un punto sul radar, con la distanza in scala logaritmica rispetto a quella tra Terra e Luna: i più vicini non finiscono schiacciati al centro. Li dispongo con l'angolo aureo, così non si sovrappongono.",
      },
      {
        title: "Dimensioni che si capiscono",
        description:
          "Nella scheda di ogni asteroide il diametro stimato è messo a confronto con oggetti che tutti conoscono, così un numero in metri diventa qualcosa che si riesce a immaginare.",
      },
      {
        title: "Statistiche su misura",
        description:
          "Distanze nel tempo e asteroidi divisi per fascia di diametro, su periodi fino a 90 giorni, con il conto dei pericolosi e di quelli sopra il chilometro.",
      },
    ],
    gallery: [
      { src: neoLista, alt: "NASA NEO Dashboard: la lista degli asteroidi con i filtri per data, pericolosità e ordinamento" },
      { src: neoDettaglio, alt: "NASA NEO Dashboard: la scheda dell'asteroide 2006 VG13 con il radar dei passaggi storici e futuri" },
      { src: neoStatistiche, alt: "NASA NEO Dashboard: le statistiche del periodo, con totale, pericolosi e asteroide più vicino" },
      { src: neoGrafici, alt: "NASA NEO Dashboard: i grafici della distanza nel tempo e della distribuzione per diametro" },
    ],
  },
];

/** Vecchi id di /case-studies/:id → nuovi slug, per non rompere link già condivisi. */
export const LEGACY_PROJECT_IDS = {
  "project-01": "readit",
  "project-02": "hub",
  "project-04": "volta",
};
