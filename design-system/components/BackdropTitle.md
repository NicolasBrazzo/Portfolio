# BackdropTitle

I titoli display del sito, in tre registri: dietro, davanti e accento.

- **Dietro** (`nb-backdrop`): stile `display-backdrop`, centrato, adattato via JS al 98,5% della larghezza della sezione. Gradiente da `title-back-1` a `title-back-4` che si spegne verso il basso, con il riflesso `sheen` che scorre in 16 secondi. Parallasse leggero allo scroll, al massimo 18px. Il contenuto che segue parte 28–52px sotto e non si sovrappone alle lettere.
- **Davanti** (`nb-front`): stili `display` o `title`, gradiente da `ink-hi` a `ink-fade`. Per i titoli che devono essere letti per primi.
- **Accento** (`nb-front nb-accent`): gradiente diagonale da `lavender-mist` a `lavender-deep`. Una parola per pagina, per la chiamata finale ("Parliamone"). Il punto finale può essere un `Spark`.
- Il consumatore fornisce il testo, breve: due o tre parole per "dietro".
- Usa "dietro" al massimo per due sezioni consecutive e mai con meno di tre parole se la larghezza lo rende gigantesco: un titolo corto va "davanti", con dimensione contenuta.
- Sempre in `<h1>`/`<h2>`: è il titolo vero della sezione, non decorazione.
