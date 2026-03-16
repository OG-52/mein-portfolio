/**
 * Services.jsx – 4 reduzierte Dienstleistungen im Split-Vision-Stil
 *
 * Nummerierte Sections (01–04), minimalistisch, seriös.
 * Realistische Azubi-Level Services mit klarer Einordnung.
 *
 * Tailwind CSS v4 · animate.css · Mobile-first · Accessible
 */

// --------------------------------------------------------------------------
// SERVICES – abgespeckt auf Azubi-Niveau nach 6 Monaten
// --------------------------------------------------------------------------
const services = [
  {
    num: '01',
    title: 'Websites & Landingpages',
    description:
      'Moderne, schnelle Webseiten mit React, Next.js und Tailwind CSS. Responsive, performant, SEO-Grundlagen inklusive. Ideal für Handwerker, Praxen und kleine Unternehmen.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Responsive'],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.3} stroke="currentColor" className="h-6 w-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Automationen & Workflows',
    description:
      'Einfache Prozesse automatisieren mit n8n und grundlegenden Integrationen. Wiederkehrende Aufgaben eliminieren, Daten zwischen Tools verbinden, Zeit sparen.',
    tags: ['n8n', 'Workflows', 'API-Basics', 'Integrationen'],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.3} stroke="currentColor" className="h-6 w-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'IT-Support & Systeme',
    description:
      'PC-Reparatur, Netzwerk-Setup, Troubleshooting und Systemoptimierung. Vor Ort in Simbach am Inn oder remote. Zuverlässig und ohne unnötige Wartezeit.',
    tags: ['Windows', 'Linux', 'Netzwerk', 'Hardware'],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.3} stroke="currentColor" className="h-6 w-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'AI-Assistenzen & lokale Setups',
    description:
      'Erste Schritte mit lokalen LLMs, einfache RAG-Tests und Self-Hosted-Lösungen. Ollama, Proxmox-Grundlagen und AI-Workflows für den Einstieg.',
    tags: ['Ollama', 'RAG-Basics', 'Proxmox', 'Self-Hosted'],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.3} stroke="currentColor" className="h-6 w-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-slate-950 py-24 sm:py-32"
    >
      {/* Hintergrund-Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3
                   h-[400px] w-[400px] rounded-full
                   bg-violet-600/4 blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Section-Header ─────────────────────────────────────── */}
        <div className="animate__animated animate__fadeInUp max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            Leistungen
          </p>
          <h2
            id="services-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Was ich anbiete
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/40">
            Fokussiert auf das, was ich nach 6 Monaten Ausbildung sicher
            liefern kann. Kein Overengineering, keine falschen Versprechen.
          </p>
        </div>

        {/* ── Services Grid ──────────────────────────────────────── */}
        <div
          className="mt-16 grid gap-px overflow-hidden rounded-2xl
                     border border-white/[0.06] bg-white/[0.03]
                     sm:grid-cols-2"
          role="list"
        >
          {services.map((service) => (
            <article
              key={service.num}
              role="listitem"
              className="animate__animated animate__fadeInUp
                         group flex flex-col bg-slate-950 p-8
                         transition-colors duration-300
                         hover:bg-white/[0.02]
                         sm:p-10"
            >
              {/* Nummer + Icon */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-violet-500">
                  {service.num}
                </span>
                <span className="text-white/20 transition-colors duration-300 group-hover:text-violet-400">
                  {service.icon}
                </span>
              </div>

              {/* Titel */}
              <h3 className="mt-6 text-lg font-bold text-white">
                {service.title}
              </h3>

              {/* Beschreibung */}
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/40">
                {service.description}
              </p>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.06] bg-white/[0.02]
                               px-2.5 py-0.5 text-[10px] font-semibold
                               uppercase tracking-wider text-white/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* ── Hinweis ────────────────────────────────────────────── */}
        <div className="animate__animated animate__fadeIn animate__delay-1s mt-10 text-center">
          <p className="text-sm text-white/30">
            Preise fair &amp; transparent – Details gerne im persönlichen Gespräch.
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center gap-2
                       text-sm font-semibold text-violet-400
                       transition-colors duration-300 hover:text-violet-300"
          >
            Projekt anfragen
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
