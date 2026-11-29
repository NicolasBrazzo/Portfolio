import { Label } from './Label'

/**
 * Una tappa della storia. Il nodo e la linea li disegna chi la usa.
 *
 * - period   → anno o intervallo
 * - turn     → tag dei cambi di direzione: "Imprevisto" o "Svolta"
 * - figure   → { value, caption }, l'unico numero protagonista
 * - items    → elenco con icone: [{ icon, text }]
 * - children → in fondo, per un pulsante
 */
export function Chapter({ period, turn, title, figure, text, items, children }) {
  return (
    <div className="flex flex-col items-start gap-2.5">
      <p className="m-0 flex items-center gap-2.5">
        <Label tone="accent">{period}</Label>
        {turn && <Label tone="turn">{turn}</Label>}
      </p>

      <h3 className="m-0 text-heading text-ink-bright">{title}</h3>

      {figure && (
        <p className="m-0 flex items-baseline gap-3">
          {/* pr-1.5: con il tracking stretto l'ultima lettera uscirebbe dal gradiente */}
          <span className="text-grad-numeral pr-1.5 text-numeral">{figure.value}</span>
          <Label className="max-w-24">{figure.caption}</Label>
        </p>
      )}

      {text && <p className="m-0 text-body text-ink-soft">{text}</p>}

      {items && (
        <ul className="m-0 mt-1 flex list-none flex-col gap-2 p-0">
          {items.map(({ icon: Icon, text: item }) => (
            <li key={item} className="flex items-center gap-3 text-body text-ink-soft">
              <Icon aria-hidden="true" className="size-4.5 shrink-0 text-lavender" />
              {item}
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}
