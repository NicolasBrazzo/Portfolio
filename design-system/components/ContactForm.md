# ContactForm

Il modulo di contatto: campi scuri dentro un pannello di vetro con il filo di luce in alto.

- Il pannello (`nb-glass`): `glass` con la luce `glass-glow` in alto, bordo `edge`, `radius-xl`, blur 8px, padding `space-8`. Il blur è ammesso solo qui e nella navbar.
- Campi (`nb-field`): etichetta `label` in `ink-soft` sopra, fondo `field`, bordo `field-line`, `radius-md`, testo `body`, esempi in `placeholder`. Al focus il bordo diventa `field-focus` con l'alone `shadow-field-focus`.
- Nome ed Email affiancati, Messaggio a tutta larghezza, pulsante primario in basso a sinistra. Sotto 520px i campi si impilano.
- **Errore**: il campo prende `aria-invalid="true"` e il bordo `danger`; sotto compare un messaggio `nb-error` con icona, collegato con `aria-describedby`. Il messaggio dice cosa manca e come correggere ("Manca il dominio dopo la @, per esempio nome@gmail.com."), mai solo "Campo non valido". Valida all'uscita dal campo e all'invio, non a ogni tasto.
- Il consumatore fornisce l'invio: intercetta `submit` e mandalo al proprio backend (Express, Formspree). Mostra la conferma solo quando il backend risponde; se l'invio fallisce, un messaggio `nb-error` sopra il pulsante dice cosa fare (riprovare o scrivere all'email).
- Ogni campo ha `id`, `label` collegata e `autocomplete`. Testi d'esempio brevi e in seconda persona: "Il tuo nome", "Di cosa vuoi parlare?".
