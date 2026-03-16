/**
 * Skills.jsx – Kompetenz-Übersicht im Split-Vision-Stil
 *
 * Minimalistische Darstellung mit horizontalen Bars und Tech-Tags.
 * Ehrlich, ohne Übertreibung – aktueller Stand der Ausbildung.
 *
 * Tailwind CSS v4 · animate.css · Mobile-first · Accessible
 */

// --------------------------------------------------------------------------
// SKILLS – ehrlich eingestuft
// --------------------------------------------------------------------------
const coreSkills = [
  { name: 'IT-Support & Troubleshooting', percent: 90 },
  { name: 'Netzwerktechnik (LAN/WLAN)', percent: 85 },
  { name: 'Windows & Linux Systeme', percent: 80 },
  { name: 'Hardware & Reparatur', percent: 80 },
  { name: 'Webentwicklung (React, Tailwind)', percent: 65 },
  { name: 'Automatisierung (n8n, APIs)', percent: 55 },
]

const techStack = [
  { category: 'Systeme', items: ['Windows 10/11', 'Ubuntu', 'Proxmox'] },
  { category: 'Netzwerk', items: ['TCP/IP', 'DNS', 'DHCP', 'WLAN', 'VPN'] },
  { category: 'Web', items: ['React', 'Next.js', 'Tailwind CSS', 'Vite'] },
  { category: 'Tools', items: ['n8n', 'Ollama', 'Docker', 'Git'] },
]

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-slate-950 py-24 sm:py-32"
    >
      {/* Hintergrund-Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-0
                   h-[380px] w-[380px] rounded-full
                   bg-violet-600/4 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Section-Header ─────────────────────────────────────── */}
        <div className="animate__animated animate__fadeInUp max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            Kompetenzen
          </p>
          <h2
            id="skills-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Aktueller Stand
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/40">
            Ehrliche Einschätzung. Wächst mit jedem Projekt.
          </p>
        </div>

        {/* ── 2-Spalten Layout ────────────────────────────────────── */}
        <div className="mt-16 gap-16 lg:grid lg:grid-cols-2">

          {/* ── Progress-Bars (links) ─────────────────────────────── */}
          <div className="animate__animated animate__fadeInUp animate__delay-1s">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/30">
              Kernkompetenzen
            </h3>
            <div className="mt-6 space-y-5" role="list">
              {coreSkills.map((skill) => (
                <div key={skill.name} role="listitem">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-white/70">
                      {skill.name}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-white/30">
                      {skill.percent}%
                    </span>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.04]"
                    role="progressbar"
                    aria-valuenow={skill.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name}: ${skill.percent} Prozent`}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-violet-400
                                 transition-all duration-700 ease-out"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Tech-Stack (rechts) ───────────────────────────────── */}
          <div className="animate__animated animate__fadeInUp animate__delay-1s mt-12 lg:mt-0">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/30">
              Tech-Stack
            </h3>
            <div className="mt-6 space-y-8">
              {techStack.map((group) => (
                <div key={group.category}>
                  <p className="text-sm font-bold text-white/60">
                    {group.category}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.06] bg-white/[0.02]
                                   px-3 py-1.5 text-xs font-medium text-white/40
                                   transition-colors duration-200
                                   hover:border-violet-500/20 hover:text-violet-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
