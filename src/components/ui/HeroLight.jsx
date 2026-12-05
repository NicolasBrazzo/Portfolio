/**
 * Le luci della hero: la nebula in alto a sinistra e il fascio diagonale.
 * Partono da dietro la navbar (alta 18). Decorative; vanno in un genitore
 * `relative`, che le contiene.
 */
export function HeroLight() {
  return (
    <div
      aria-hidden="true"
      className="light-nebula pointer-events-none absolute inset-x-0 -top-18 bottom-0 overflow-clip"
    >
      <div className="light-beam absolute -top-3/10 -left-7/50 h-19/20 w-31/50" />
    </div>
  )
}
