/**
 * Navbar.jsx – Sticky Navigation im Split-Vision-Stil
 *
 * Minimalistisch · Glasmorphism · Slide-in Panel
 * Tailwind CSS v4 · Mobile-first · Accessible
 */

import { useState, useEffect } from 'react'

const LOGO_NAME = 'Oliver Görzen'
const LOGO_SUB = 'Split-Vision'

const navLinks = [
  { label: 'Über mich', href: '#about' },
  { label: 'Leistungen', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projekte', href: '#projects' },
  { label: 'Kontakt', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 32) }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  function closeMenu() { setMenuOpen(false) }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300
                  ${scrolled
                    ? 'bg-slate-950/85 shadow-lg shadow-slate-950/50 backdrop-blur-xl border-b border-white/[0.04]'
                    : 'bg-transparent'}`}
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
        aria-label="Hauptnavigation"
      >
        {/* ── Logo ──────────────────────────────────────────────────── */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-white transition-colors hover:text-violet-400"
          aria-label="Zurück zum Anfang"
          onClick={closeMenu}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md
                       bg-violet-600 text-xs font-black text-white
                       transition-all duration-300
                       group-hover:bg-violet-500"
            aria-hidden="true"
          >
            OG
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight tracking-tight">
              {LOGO_NAME}
            </span>
            <span className="text-[10px] font-medium tracking-wide text-white/30">
              {LOGO_SUB}
            </span>
          </div>
        </a>

        {/* ── Desktop-Links ─────────────────────────────────────────── */}
        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-white/50
                           transition-colors duration-200
                           hover:bg-white/[0.04] hover:text-white
                           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-lg
                         bg-violet-600 px-5 py-2 text-sm font-semibold text-white
                         shadow-md shadow-violet-500/30
                         transition-all duration-300
                         hover:bg-violet-700 hover:shadow-violet-500/40
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              Projekt anfragen
            </a>
          </li>
        </ul>

        {/* ── Hamburger (Mobile) ────────────────────────────────────── */}
        <button
          type="button"
          onClick={() => setMenuOpen((p) => !p)}
          className="relative z-50 flex h-10 w-10 items-center justify-center
                     rounded-md text-white/60 transition-colors
                     hover:bg-white/[0.04] hover:text-white
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400
                     lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
        >
          <span className="flex h-5 w-5 flex-col items-center justify-center gap-[5px]">
            <span className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 origin-center ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${menuOpen ? 'opacity-0 scale-0' : ''}`} />
            <span className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 origin-center ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </span>
        </button>
      </nav>

      {/* ── Mobiles Menü ────────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden
                    ${menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden="true"
        onClick={closeMenu}
      />
      <div
        id="mobile-menu"
        className={`fixed right-0 top-0 z-40 flex h-full w-72 flex-col
                    border-l border-white/[0.04] bg-slate-950/95 px-6 pb-8 pt-24
                    backdrop-blur-xl transition-transform duration-300 ease-out lg:hidden
                    ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobiles Navigationsmenü"
      >
        <ul className="flex flex-col gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="block rounded-lg px-4 py-3 text-base font-medium text-white/60
                           transition-colors duration-200
                           hover:bg-white/[0.04] hover:text-white
                           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={closeMenu}
          className="mt-6 flex items-center justify-center gap-2 rounded-lg
                     bg-violet-600 px-6 py-3 text-sm font-semibold text-white
                     shadow-lg shadow-violet-500/30 transition-all duration-300
                     hover:bg-violet-700
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          Projekt anfragen
        </a>
        <p className="mt-auto text-[10px] font-medium tracking-wide text-white/20">
          {LOGO_NAME} · {LOGO_SUB}
        </p>
      </div>
    </header>
  )
}
