/**
 * Footer.jsx – Footer im Split-Vision-Stil
 *
 * Minimalistisch, clean, mit Split-Vision-Branding.
 * Tailwind CSS v4 · Mobile-first · Accessible
 */

// --------------------------------------------------------------------------
const NAME = 'Oliver Görzen'
const CLAIM = 'Websites, Automationen & IT-Systeme aus Simbach am Inn.'
const EMAIL = 'oliver.goerzen@split-vision.de'
const STUDIO_URL = 'https://www.split-vision.de/'
// --------------------------------------------------------------------------

const navLinks = [
  { label: 'Über mich', href: '#about' },
  { label: 'Leistungen', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projekte', href: '#projects' },
  { label: 'Kontakt', href: '#contact' },
]

const legalLinks = [
  { label: 'Impressum', href: '#impressum' },
  { label: 'Datenschutz', href: '#datenschutz' },
]

export default function Footer() {
  return (
    <footer
      className="relative border-t border-white/[0.04] bg-slate-950"
      role="contentinfo"
    >
      {/* Top-Linie */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px
                   bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        {/* ── 3-Spalten ──────────────────────────────────────────── */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">

          {/* Spalte 1: Branding */}
          <div>
            <a
              href="#hero"
              className="group inline-flex items-center gap-2.5 text-white
                         transition-colors hover:text-violet-400"
              aria-label="Zurück zum Anfang"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md
                           bg-violet-600 text-[10px] font-black text-white
                           transition-all duration-300 group-hover:bg-violet-500"
                aria-hidden="true"
              >
                OG
              </span>
              <span className="text-sm font-bold tracking-tight">
                {NAME}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/30">
              {CLAIM}
            </p>
            <p className="mt-3 text-xs text-white/20">
              Teil von{' '}
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-400/60 transition-colors hover:text-violet-400"
              >
                Split-Vision
              </a>
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-3 block text-xs text-white/20 transition-colors hover:text-violet-400"
            >
              {EMAIL}
            </a>
          </div>

          {/* Spalte 2: Navigation */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/30 transition-colors duration-200
                               hover:text-violet-400
                               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Spalte 3: Rechtliches */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
              Rechtliches
            </h3>
            <ul className="mt-4 space-y-2.5" role="list">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/30 transition-colors duration-200
                               hover:text-violet-400
                               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar ─────────────────────────────────────────── */}
        <div
          className="mt-14 flex flex-col items-center gap-4
                     border-t border-white/[0.04] pt-8
                     sm:flex-row sm:justify-between"
        >
          <p className="text-[11px] text-white/15">
            &copy; 2026 {NAME} · Teil von Split-Vision
          </p>
          <p className="text-[11px] text-white/10">
            Gebaut mit React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
