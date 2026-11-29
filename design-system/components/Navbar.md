# Navbar

La barra di navigazione fissa in alto: il nome a sinistra, le sezioni al centro, il CV a destra.

- **Fondo** (`nb-nav`): `veil` con blur 8px e una linea `line` sotto. Alta 72px, contenuto largo al massimo `content-max`. Resta in alto mentre si scorre (`position: sticky`).
- **Nome** (`nb-name`): "Nicolas Brazzo" in Inter Tight 600 17px, `ink`. Non esiste un logo e non va aggiunto nessun simbolo o punto colorato. Porta all'inizio della pagina.
- **Voci** (`nb-nav-links`): Progetti, Stack, Chi sono, Contatti, in stile `label` e `ink-muted`. Nessun numero davanti. La voce della sezione visibile prende `aria-current="true"`: testo `ink` e una linea di 1px in `lavender-text` sotto.
- **CV** (`nb-cv`): "Scarica il CV" come link testuale mono in `lavender-text`, con la freccia verso il basso. Non è un pulsante primario: il primario della pagina è "Conosciamoci" nella hero.
- Niente puntino "disponibile" nella navbar: lo stato compare solo nei contatti, accanto alla frase che lo spiega.
- **Mobile** (sotto `breakpoint`): restano nome e un pulsante quadrato da 44px con l'icona menu (Lucide `Menu`, `X` quando è aperto), con `aria-label` e `aria-expanded`. Il menu aperto copre lo schermo su `ground`, con le voci in stile `title` e gradiente da `ink-hi` a `ink-fade`, e il link al CV in fondo. Mentre è aperto blocca lo scroll della pagina; si chiude con Esc, con il pulsante e scegliendo una voce.
- Il consumatore fornisce le voci con le ancore, l'URL del CV e la sezione attiva (di solito con un IntersectionObserver).
