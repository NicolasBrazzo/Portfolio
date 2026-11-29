# Ruler

Un righello con tacche ogni 28px che si riempie di lavanda mentre si avanza in una sezione a scroll orizzontale.

- Linea base bianca al 12%, tacche al 18%, riempimento `lavender-text` con un bagliore.
- Il consumatore aggiorna la larghezza del riempimento (o `transform: scaleX`) in base all'avanzamento, da 0 a 1.
- Va in fondo alla sezione bloccata, con lo stesso margine laterale del contenuto. Si nasconde sotto `breakpoint`, dove lo scroll torna verticale.
