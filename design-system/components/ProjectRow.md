# ProjectRow

Una riga della sezione progetti: anteprima in una cornice media a sinistra, informazioni a destra.

- Il consumatore fornisce: lo screenshot (16:10, ritagliato dall'alto) oppure niente, e allora compare lo stato "Anteprima in arrivo"; la categoria come etichetta accesa ("Lettura", "Dashboard"); il nome; una descrizione di una o due righe; Anno e Stack; l'`href` del caso studio.
- Niente numero d'ordine del progetto ("P—01"): l'ordine si legge dalla pagina.
- Colonne in proporzione 1,15 : 1 con gap tra 32 e 80px, centrate in verticale. Sotto `breakpoint` l'immagine va sopra il testo.
- Le righe sono separate da una linea `line`, non sono card. La cornice (`nb-media`) si alza di 4px all'hover di tutta la riga e l'immagine si ingrandisce del 2,5%.
- Metadati solo Anno e Stack. Niente "Ruolo", "Durata", "Cliente", niente statistiche.
- Lo screenshot ha sempre un `alt` che descrive cosa si vede.
