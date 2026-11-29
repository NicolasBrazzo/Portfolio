# AsciiFigure

Una figura disegnata con caratteri monospazio su canvas: il ritratto, le mani, il cavallo, le icone, il campo segnale.

- Il consumatore fornisce un'immagine sorgente in scala di grigi con canale alfa (la sagoma già scontornata), la rampa di colore e il passo dei caratteri.
- La figura si costruisce campionando l'immagine a una griglia di passo `step`. Ogni cella sopra soglia diventa un carattere della rampa (`.,:;-~=+*ox%#&$@`, oppure quella del codice) colorato tra `<rampa>-low` e `<rampa>-high` con esponente 0,8.
- Scegli la rampa dal significato: principale per persone e oggetti, codice per ciò che è macchina, umana per il gesto del designer, sfondo per figure dietro il testo.
- Passo 4–7px per le figure, 13px per i campi di sfondo. Precarica i glifi in canvas piccoli e disegnali con `drawImage`: è molto più veloce di `fillText` a ogni frame.
- Comportamento: nella hero si compone da particelle sparse e reagisce al mouse; altrove compare già composta e ferma. Le icone della hero si scambiano ricomponendosi, una alla volta ogni 2,4 secondi.
- Mai cornici, bordi o card intorno. Al massimo un `halo` radiale dietro.
- Ferma il disegno quando la figura è fuori dallo schermo e rispetta `prefers-reduced-motion`.
