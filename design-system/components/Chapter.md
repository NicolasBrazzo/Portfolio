# Chapter

Una tappa della storia: un nodo sulla strada, l'anno, un titolo e una o due frasi.

- La strada (`nb-trail`) sale da sinistra in basso a destra in alto, a spezzate con angoli netti. Scende solo negli imprevisti: il percorso non è lineare ma arriva in alto.
- Due tipi di nodo: `nb-node` (cerchio vuoto) per le tappe normali, `nb-node-turn` con alone `nb-node-halo` per imprevisti e svolte, insieme al tag nell'etichetta.
- Il consumatore fornisce: anno o intervallo, eventuale tag (`Imprevisto`, `Svolta`), titolo in stile `heading`, testo in `body`. In alternativa al testo, un solo numero protagonista (`nb-numeral`) con la sua didascalia mono.
- Il capitolo sta sopra il nodo se la strada sale dopo di lui, sotto se sale verso di lui: la linea non deve mai attraversare il testo.
- Su desktop la strada scorre in orizzontale con la sezione bloccata e si disegna mentre si scorre; il righello (`Ruler`) mostra l'avanzamento. Sotto `breakpoint` diventa una linea verticale con i capitoli impilati.
