/**
 * Projects.jsx – Projekt-Showcase im Split-Vision-Stil
 *
 * Ehrliche Projekte: 1 echtes + 3 realistische Azubi-Beispiele.
 * Nummerierte Cards, minimalistisch, Status-Badges.
 *
 * Tailwind CSS v4 · animate.css · Mobile-first · Accessible
 */

// --------------------------------------------------------------------------
// PROJEKTE – ehrlich, kein Aufblasen
// --------------------------------------------------------------------------
const projects = [
  {
    num: '01',
    title: 'Portfolio-Webseite',
    subtitle: 'Dieses Projekt – live & produktionsreif',
    description:
      'Mein erstes echtes Webprojekt. Komplett selbst gebaut mit Vite, React und Tailwind CSS. Responsive, performant, im Split-Vision-Stil. Kein Template, kein Baukausten.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Responsive'],
    status: 'Live',
    statusColor: 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/20',
    featured: true,
  },
  {
    num: '02',
    title: 'WLAN-Optimierung',
    subtitle: 'Privates Netzwerkprojekt',
    description:
      'Heim-WLAN mit Funklöchern auf zwei Etagen analysiert und behoben. Access-Point-Planung, Kanalanalyse, Mesh-Setup. Ergebnis: stabiles WLAN in jedem Raum.',
    tags: ['WLAN', 'Netzwerk', 'Mesh', 'Troubleshooting'],
    status: 'Abgeschlossen',
    statusColor: 'text-violet-400 bg-violet-500/10 ring-violet-500/20',
  },
  {
    num: '03',
    title: 'PC-Upgrade & Migration',
    subtitle: 'Hardware-Projekt',
    description:
      'Familien-PC von 2018 fit für Windows 11 gemacht. SSD-Einbau, RAM auf 16 GB, frische Installation und Datenmigration. Bootzeit von 90 auf unter 15 Sekunden.',
    tags: ['Hardware', 'Windows 11', 'SSD', 'Migration'],
    status: 'Abgeschlossen',
    statusColor: 'text-violet-400 bg-violet-500/10 ring-violet-500/20',
  },
  {
    num: '04',
    title: 'Proxmox-Testumgebung',
    subtitle: 'Virtualisierung & Linux',
    description:
      'Auf alter Hardware eine Proxmox-Umgebung aufgebaut. Mehrere VMs, Docker-Container, Netzwerk-Segmentierung und automatische Backups. Lernumgebung für den Alltag.',
    tags: ['Proxmox', 'Linux', 'Docker', 'Virtualisierung'],
    status: 'In Arbeit',
    statusColor: 'text-amber-400 bg-amber-500/10 ring-amber-500/20',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-slate-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Section-Header ─────────────────────────────────────── */}
        <div className="animate__animated animate__fadeInUp max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            Projekte
          </p>
          <h2
            id="projects-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Was ich bisher gebaut habe
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/40">
            Ehrlich statt aufgeblasen. Echte Projekte aus Ausbildung und Eigeninitiative.
          </p>
        </div>

        {/* ── Projects-Liste ─────────────────────────────────────── */}
        <div className="mt-16 space-y-px overflow-hidden rounded-2xl border border-white/[0.06]" role="list">
          {projects.map((project) => (
            <article
              key={project.num}
              role="listitem"
              className={`animate__animated animate__fadeInUp
                          group flex flex-col gap-6 bg-slate-950 p-8
                          transition-colors duration-300
                          hover:bg-white/[0.02]
                          sm:p-10
                          ${project.featured ? 'lg:flex-row lg:items-start lg:gap-12' : 'lg:flex-row lg:items-start lg:gap-12'}`}
            >
              {/* Nummer + Status */}
              <div className="flex shrink-0 items-center gap-4 lg:w-40 lg:flex-col lg:items-start lg:gap-3">
                <span className="text-2xl font-extrabold tracking-tight text-white/10">
                  {project.num}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold
                              uppercase tracking-wider ring-1
                              ${project.statusColor}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-white/30">
                  {project.subtitle}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/40">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
