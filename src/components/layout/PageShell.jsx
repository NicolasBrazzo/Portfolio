import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Cornice comune a tutte le pagine: navbar e footer. */
export function PageShell({ children }) {
  return (
    <>
      <Navbar />
      <main id="top">{children}</main>
      <Footer />
    </>
  )
}
