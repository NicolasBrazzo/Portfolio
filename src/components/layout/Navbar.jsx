import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDown, Menu, X } from 'lucide-react'
import { cx } from '@/lib/cx'
import { getLenis, scrollToTarget } from '@/lib/scroll'
import { CV_FILENAME, NAV_COPY, NAV_LINKS, OWNER } from '@/constants/site'
import cvUrl from '@/assets/Nicolas Brazzo Frontend Developer · React.pdf?url'

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

/** Sezione attualmente in vista, letta con IntersectionObserver. */
function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!enabled) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids, enabled])

  return enabled ? active : null
}

function lockScroll() {
  getLenis()?.stop()
  document.body.style.overflow = 'hidden'
}

function unlockScroll() {
  getLenis()?.start()
  document.body.style.overflow = ''
}

/** Menu mobile aperto: blocca lo scroll, si chiude con Esc e quando si torna sopra il breakpoint. */
function useMenuLock(open, close) {
  useEffect(() => {
    if (!open) return
    lockScroll()

    const breakpoint = getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-md').trim()
    const desktop = window.matchMedia(`(min-width: ${breakpoint})`)
    const onResize = () => desktop.matches && close()
    const onKey = (event) => event.key === 'Escape' && close()

    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open, close])
}

/** Link testuale al CV. Il display lo decide chi lo usa (hidden/inline-flex). */
function CvLink({ className }) {
  return (
    <a
      href={cvUrl}
      download={CV_FILENAME}
      className={cx('label min-h-11 items-center gap-2 text-lavender-text no-underline', className)}
    >
      {NAV_COPY.cv}
      <ArrowDown aria-hidden="true" className="size-4" strokeWidth={1.75} />
    </a>
  )
}

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(SECTION_IDS, isHome)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useMenuLock(menuOpen, closeMenu)

  /* In home le ancore scorrono sul posto; dalle altre pagine il Link
     porta a /#id e ci pensa SmoothScroll. */
  const handleNav = (event, id) => {
    setMenuOpen(false)
    if (!isHome) return
    event.preventDefault()
    // Lo sblocco dell'effetto arriva dopo il render: Lenis ancora fermo ignorerebbe lo scroll.
    unlockScroll()
    scrollToTarget(`#${id}`)
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-veil backdrop-blur-sm">
        <div className="gutter mx-auto flex h-18 max-w-content items-center justify-between gap-6">
          <Link
            to="/"
            onClick={(e) => handleNav(e, 'top')}
            className="text-body-lg font-semibold tracking-tight whitespace-nowrap text-ink no-underline"
          >
            {OWNER}
          </Link>

          <nav aria-label="Sezioni" className="hidden md:block">
            <ul className="m-0 flex list-none items-center gap-8 p-0">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <Link
                    to={`/#${id}`}
                    onClick={(e) => handleNav(e, id)}
                    aria-current={active === id ? 'true' : undefined}
                    className={cx(
                      'label relative inline-flex min-h-11 items-center no-underline transition-colors duration-200 hover:text-ink',
                      'after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:bg-lavender-text after:opacity-0',
                      'aria-[current=true]:after:opacity-100',
                      active === id ? 'text-ink' : 'text-ink-muted',
                    )}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <CvLink className="hidden md:inline-flex" />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? NAV_COPY.closeMenu : NAV_COPY.openMenu}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-lift text-ink md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-4.5" strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" className="size-4.5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </header>

      {/* Fuori dall'header: il suo backdrop-filter farebbe da contenitore al position fixed */}
      <nav
        id="mobile-menu"
        aria-label="Sezioni"
        inert={!menuOpen}
        className={cx(
          'gutter fixed inset-x-0 top-18 bottom-0 z-50 flex flex-col gap-2 overflow-y-auto bg-ground py-8 md:hidden',
          'transition-opacity duration-200',
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        {NAV_LINKS.map(({ label, id }) => (
          <Link
            key={id}
            to={`/#${id}`}
            onClick={(e) => handleNav(e, id)}
            aria-current={active === id ? 'true' : undefined}
            className="text-grad-front flex min-h-14 items-center text-title no-underline"
          >
            {label}
          </Link>
        ))}
        <CvLink className="mt-4 inline-flex self-start" />
      </nav>
    </>
  )
}
