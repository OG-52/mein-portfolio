/**
 * Contact.jsx – Kontakt-Section im Split-Vision-Stil
 *
 * Clean, direkt, ohne Umwege. Formspree-Formular + Kontaktdaten.
 * Violet-Focus-States, minimalistisches Design.
 *
 * Tailwind CSS v4 · animate.css · Mobile-first · Accessible
 */

import { useState } from 'react'

// --------------------------------------------------------------------------
// KONTAKTDATEN
const EMAIL = 'oliver.goerzen@split-vision.de'
const TELEFON = '+49 176 83381826'
const WHATSAPP_URL = 'https://wa.me/4917683381826?text=Hallo%20Oliver,%20ich%20hätte%20eine%20Frage%20zu...'
const ORT = 'Simbach am Inn'
// FORMSPREE: https://formspree.io → neues Formular → ID kopieren
const FORMSPREE_URL = 'https://formspree.io/f/DEINE-FORM-ID'
// --------------------------------------------------------------------------

const serviceOptions = [
  'Website / Landingpage',
  'Automation / Workflow',
  'IT-Support / Systeme',
  'AI-Setup / Beratung',
  'Sonstiges',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    const form = e.target
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) { setSubmitted(true); form.reset() }
    } catch {
      setSubmitted(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-slate-950 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4
                   h-[360px] w-[360px] rounded-full
                   bg-violet-600/4 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Section-Header ─────────────────────────────────────── */}
        <div className="animate__animated animate__fadeInUp max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            Kontakt
          </p>
          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Projekt anfragen
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/40">
            Kurz beschreiben, was du brauchst. Ich melde mich innerhalb von 24h.
          </p>
        </div>

        {/* ── 2-Spalten Layout ────────────────────────────────────── */}
        <div className="mt-16 gap-16 lg:grid lg:grid-cols-5">

          {/* ── Kontaktinfos (2/5) ────────────────────────────────── */}
          <div className="animate__animated animate__fadeInUp animate__delay-1s lg:col-span-2">
            <div className="space-y-6">
              {/* E-Mail */}
              <div className="border-l-2 border-white/[0.06] pl-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                  E-Mail
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-1 block text-sm font-medium text-white/70
                             transition-colors hover:text-violet-400"
                >
                  {EMAIL}
                </a>
              </div>

              {/* Telefon */}
              <div className="border-l-2 border-white/[0.06] pl-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                  Telefon
                </p>
                <a
                  href={`tel:${TELEFON.replace(/\s/g, '')}`}
                  className="mt-1 block text-sm font-medium text-white/70
                             transition-colors hover:text-violet-400"
                >
                  {TELEFON}
                </a>
              </div>

              {/* Standort */}
              <div className="border-l-2 border-white/[0.06] pl-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                  Standort
                </p>
                <p className="mt-1 text-sm font-medium text-white/70">
                  {ORT}
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5
                         rounded-lg bg-emerald-600 px-6 py-3
                         text-sm font-semibold text-white
                         shadow-lg shadow-emerald-600/20
                         transition-all duration-300
                         hover:bg-emerald-500 hover:shadow-emerald-500/25 hover:scale-[1.02]
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp schreiben
            </a>
          </div>

          {/* ── Formular (3/5) ────────────────────────────────────── */}
          <div className="animate__animated animate__fadeInUp animate__delay-1s mt-12 lg:col-span-3 lg:mt-0">
            {submitted ? (
              <div
                className="animate__animated animate__fadeIn
                           flex flex-col items-center justify-center
                           rounded-2xl border border-emerald-500/20
                           bg-white/[0.02] px-8 py-16 text-center"
                role="status"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 ring-1 ring-emerald-500/20">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-emerald-400" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  Nachricht erhalten.
                </h3>
                <p className="mt-2 text-sm text-white/40">
                  Ich melde mich innerhalb von 24 Stunden.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-sm font-semibold text-violet-400
                             transition-colors hover:text-violet-300"
                >
                  Weitere Nachricht
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                action={FORMSPREE_URL}
                method="POST"
                className="rounded-2xl border border-white/[0.06]
                           bg-white/[0.02] p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                      Name <span className="text-violet-500">*</span>
                    </label>
                    <input type="text" id="c-name" name="name" required autoComplete="name" placeholder="Max Mustermann"
                      className="w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-violet-500/30 focus:ring-2 focus:ring-violet-500/10" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                      E-Mail <span className="text-violet-500">*</span>
                    </label>
                    <input type="email" id="c-email" name="email" required autoComplete="email" placeholder="deine@email.de"
                      className="w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-violet-500/30 focus:ring-2 focus:ring-violet-500/10" />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="c-service" className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                    Bereich
                  </label>
                  <select id="c-service" name="service" defaultValue=""
                    className="w-full appearance-none rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:border-violet-500/30 focus:ring-2 focus:ring-violet-500/10">
                    <option value="" disabled className="text-white/20">Bitte wählen…</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label htmlFor="c-msg" className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/25">
                    Projektbeschreibung <span className="text-violet-500">*</span>
                  </label>
                  <textarea id="c-msg" name="message" required rows={5} placeholder="Was brauchst du? Kurz beschreiben reicht."
                    className="w-full resize-none rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-violet-500/30 focus:ring-2 focus:ring-violet-500/10" />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2
                             rounded-lg bg-violet-600 px-7 py-3.5
                             text-sm font-semibold text-white
                             shadow-lg shadow-violet-500/30
                             transition-all duration-300
                             hover:bg-violet-700 hover:shadow-violet-500/40
                             focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400
                             disabled:opacity-50 disabled:cursor-not-allowed
                             sm:w-auto"
                >
                  {sending ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Wird gesendet…
                    </>
                  ) : 'Anfrage senden'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
