# ToolList

Nomi grandi separati da `/`, divisi in livelli di confidenza, più una colonna separata per gli strumenti AI.

- Il livello si legge dalla luminosità, non da un numero: `nb-t1` (uso ogni giorno) in `ink-bright`, `nb-t2` (con sicurezza) in grigio chiaro, `nb-t3` (sto imparando) più spento e con sottolineatura tratteggiata lavanda, perché è "in corso".
- Ogni livello: un'etichetta `label`, poi la lista in stile `list`. I livelli sono separati da linee `line`.
- Gli strumenti AI stanno in una colonna a parte (`nb-ai`), allineata a destra, in mono con gradiente bianco-lavanda e riga superiore lavanda. Possono comparire con la decodifica ASCII quando entrano nello schermo.
- Il consumatore fornisce le liste, già in ordine di importanza. Nel livello 3 avvolgi ogni nome in uno `span`.
- Niente icone o loghi delle tecnologie: solo il nome scritto.
