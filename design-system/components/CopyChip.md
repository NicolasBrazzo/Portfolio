# CopyChip

Chip a pillola che copia un valore (l'email) e conferma con una spunta.

- Due stati: a riposo icona copia ed etichetta "Copia"; dopo il clic spunta ed etichetta "Copiata" per 1,8 secondi, poi torna a riposo.
- Il consumatore fornisce il valore da copiare e chiama `navigator.clipboard.writeText` dentro il clic, con un fallback a `document.execCommand('copy')`. Mostra "Copiata" solo se la copia è riuscita.
- Mettilo accanto al valore che copia, mai da solo. Il valore deve restare selezionabile come testo.
- Altezza 36px, `radius-full`, testo `label` in `lavender-text`, bordo `line-strong`.
