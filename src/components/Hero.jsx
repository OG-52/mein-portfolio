/**
 * Hero.jsx – Split-Vision-Style Hero Section
 *
 * Minimalistisch, futuristisch, typografie-stark.
 * Kein visueller Schnickschnack – der Text trägt.
 * Angelehnt an split-vision.de: seriös, direkt, technisch.
 *
 * Tailwind CSS v4 · animate.css · Mobile-first · Accessible
 */

// --------------------------------------------------------------------------
// DATEN
const NAME = 'Oliver Görzen'
const POSITION = 'Angehender Fachinformatiker Systemintegration'
const STUDIO = 'Teil von Split-Vision'
const CLAIM =
  'Websites, Automationen & IT-Systeme – sauber gedacht, zuverlässig umgesetzt.'
const SUB_CLAIM =
  'Fokus auf Lösungen, die funktionieren. Kein Overhead, keine leeren Versprechen.'
// --------------------------------------------------------------------------

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Startbereich"
      className="relative flex min-h-[100svh] items-center overflow-hidden
                 bg-gradient-to-b from-slate-950 via-violet-950 to-slate-950"
    >
      {/* ── Hintergrund ──────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2
                   h-[700px] w-[700px] rounded-full
                   bg-violet-600/6 blur-[180px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-24 sm:px-8">
        <div className="max-w-3xl">
          {/* Studio-Badge */}
          <div
            className="animate__animated animate__fadeInUp
                       inline-flex items-center gap-2.5 rounded-full
                       border border-white/[0.06] bg-white/[0.03] px-4 py-1.5
                       backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
            </span>
            <span className="text-xs font-medium tracking-wide text-white/60">
              {STUDIO}
            </span>
          </div>

          {/* Name */}
          <h1
            className="animate__animated animate__fadeInUp animate__delay-1s
                       mt-8 text-4xl font-extrabold leading-[1.08] tracking-tight
                       text-white
                       sm:text-5xl lg:text-6xl"
          >
            {NAME}
          </h1>

          {/* Position */}
          <p
            className="animate__animated animate__fadeInUp animate__delay-1s
                       mt-3 text-base font-medium tracking-wide text-white/40
                       sm:text-lg"
          >
            {POSITION}
          </p>

          {/* Trenner */}
          <div
            aria-hidden="true"
            className="animate__animated animate__fadeIn animate__delay-1s
                       mt-8 h-px w-16 bg-gradient-to-r from-violet-500 to-transparent"
          />

          {/* Claim */}
          <p
            className="animate__animated animate__fadeIn animate__delay-1s
                       mt-8 text-xl leading-relaxed text-white/80
                       sm:text-2xl lg:text-[1.7rem]"
          >
            {CLAIM}
          </p>

          {/* Sub-Claim */}
          <p
            className="animate__animated animate__fadeIn animate__delay-1s
                       mt-4 max-w-lg text-base leading-relaxed text-white/40"
          >
            {SUB_CLAIM}
          </p>

          {/* ── CTAs ─────────────────────────────────────────────── */}
          <div
            className="animate__animated animate__fadeInUp animate__delay-1s
                       mt-12 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2
                         rounded-lg bg-violet-600 px-7 py-3.5
                         text-sm font-semibold text-white
                         shadow-lg shadow-violet-500/30
                         transition-all duration-300
                         hover:bg-violet-700 hover:shadow-violet-500/40 hover:scale-[1.02]
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              Leistungen ansehen
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2
                         rounded-lg border border-white/[0.08] px-7 py-3.5
                         text-sm font-semibold text-white/70
                         transition-all duration-300
                         hover:border-white/[0.15] hover:text-white hover:scale-[1.02]
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              Projekt anfragen
            </a>
          </div>

          {/* ── Trust-Zeile ──────────────────────────────────────── */}
          <div
            className="animate__animated animate__fadeIn animate__delay-1s
                       mt-12 flex flex-wrap items-center gap-x-6 gap-y-2
                       text-[11px] font-medium uppercase tracking-[0.15em] text-white/25"
          >
            <span>Ab Sommer 2026</span>
            <span aria-hidden="true" className="hidden sm:inline">—</span>
            <span className="hidden sm:inline">Simbach am Inn</span>
            <span aria-hidden="true" className="hidden sm:inline">—</span>
            <span className="hidden sm:inline">FiSi · 2. Ausbildungsjahr</span>
          </div>
        </div>
      </div>

      {/* ── Scroll-Indicator ─────────────────────────────────────── */}
      <div className="animate__animated animate__fadeIn animate__delay-2s absolute inset-x-0 bottom-8 flex justify-center">
        <a
          href="#about"
          className="flex flex-col items-center gap-1.5 text-white/20
                     transition-colors duration-300 hover:text-violet-400"
          aria-label="Nach unten scrollen"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>

      {/* ── Bottom Fade ──────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32
                   bg-gradient-to-t from-slate-950 to-transparent"
      />
    </section>
  )
}
