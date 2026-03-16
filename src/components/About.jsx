/**
 * About.jsx – Über mich im Split-Vision-Stil
 *
 * Minimalistisch, seriös, mit nummerierten Highlights.
 * Ton: kompetent aber bescheiden, „frische FiSi-Energie".
 *
 * Tailwind CSS v4 · animate.css · Mobile-first · Accessible
 */

// Platzhalter-Foto – durch echtes Foto ersetzen
const FOTO_URL = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=80'
const FOTO_ALT = 'Oliver Görzen – Fachinformatiker Systemintegration'

const highlights = [
  {
    num: '01',
    title: 'Ausbildung',
    text: '2. Ausbildungsjahr Fachinformatiker Systemintegration. Abschlussprüfung Winter 2026/27.',
  },
  {
    num: '02',
    title: 'Fokus',
    text: 'IT-Systeme, Netzwerke, Automatisierung und erste Webprojekte mit modernem Stack.',
  },
  {
    num: '03',
    title: 'Split-Vision',
    text: 'Teil des Teams. Gleicher Qualitätsanspruch, gleiche Arbeitsweise – sauber, direkt, produktionsreif.',
  },
  {
    num: '04',
    title: 'Start',
    text: 'Ab August/September 2026 erste eigene Projekte und Dienstleistungen aus Simbach am Inn.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-slate-950 py-24 sm:py-32"
    >
      {/* Dezenter Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/4
                   h-[400px] w-[400px] rounded-full
                   bg-violet-600/4 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Section-Header ─────────────────────────────────────── */}
        <div className="animate__animated animate__fadeInUp">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            Über mich
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Die Person hinter dem Code
          </h2>
        </div>

        {/* ── Split-Layout ──────────────────────────────────────── */}
        <div className="mt-16 items-start gap-16 lg:grid lg:grid-cols-5">

          {/* TEXT (3/5) */}
          <div className="animate__animated animate__fadeInUp animate__delay-1s lg:col-span-3">
            <p className="text-xl leading-relaxed text-white/80 sm:text-2xl">
              Ich bin{' '}
              <span className="font-bold text-white">Oliver Görzen</span>,
              angehender Fachinformatiker für Systemintegration und Teil von{' '}
              <a
                href="https://www.split-vision.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-violet-400 transition-colors hover:text-violet-300"
              >
                Split-Vision
              </a>.
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/40">
              Ich bringe frische Energie, solides technisches Verständnis und
              den Anspruch mit, Dinge richtig zu machen. Nicht das Komplizierteste,
              sondern das, was funktioniert. Sauber umgesetzt, nachvollziehbar
              dokumentiert, ohne unnötigen Overhead.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/40">
              Mein Fokus: IT-Systeme stabil aufsetzen, einfache Automationen
              bauen und erste Web-Projekte sauber umsetzen – alles mit dem
              gleichen Qualitätsanspruch wie das Split-Vision-Team.
            </p>

            {/* ── Nummerierte Highlights ──────────────────────────── */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {highlights.map((h) => (
                <div
                  key={h.num}
                  className="group border-l-2 border-white/[0.06] pl-5
                             transition-colors duration-300
                             hover:border-violet-500/40"
                >
                  <span className="text-[11px] font-bold tracking-widest text-violet-500">
                    {h.num}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-white">
                    {h.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/40">
                    {h.text}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#services"
              className="group mt-10 inline-flex items-center gap-2
                         text-sm font-semibold text-white/50
                         transition-colors duration-300 hover:text-violet-400"
            >
              Was ich konkret anbiete
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          {/* FOTO (2/5) */}
          <div className="animate__animated animate__fadeIn animate__delay-1s mt-12 flex justify-center lg:col-span-2 lg:mt-0">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/[0.06]">
                <img
                  src={FOTO_URL}
                  alt={FOTO_ALT}
                  width={400}
                  height={500}
                  className="h-80 w-72 object-cover sm:h-96 sm:w-80"
                  loading="lazy"
                />
              </div>
              {/* Info-Badge */}
              <div
                className="absolute -bottom-4 -left-4 rounded-lg border border-white/[0.06]
                           bg-slate-950/90 px-4 py-2.5 shadow-xl backdrop-blur-sm"
              >
                <p className="text-xs font-bold text-white">FiSi · Split-Vision</p>
                <p className="text-[10px] text-white/30">Simbach am Inn</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
