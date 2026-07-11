import Link from 'next/link'
import Script from 'next/script'

import { Reveal } from '@/components/reveal'
import { CONTACT_EMAIL } from '@/lib/constants'

// Field styling lives here rather than the global sheet: the shared design
// system does not define an input class, and this is the only form on the site.
const fieldCss = `
.scu-field{width:100%;background:var(--surface-raised);border:1.5px solid var(--line);border-radius:14px;padding:15px 18px;font-family:inherit;font-size:16px;color:var(--charcoal);outline:none;transition:border-color .25s,box-shadow .25s}
.scu-field::placeholder{color:var(--muted)}
.scu-field:focus{border-color:var(--coral);box-shadow:0 0 0 3px rgba(232,112,58,.18)}
`

// Falls back to the public production site key; local .env sets the dummy pair.
const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '0x4AAAAAADznFhIibFzx7Pcd'

export function Contact() {
  return (
    <section id="contact" style={{ maxWidth: 1320, margin: '130px auto 0', padding: '0 16px' }}>
      <style>{fieldCss}</style>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
        async
        defer
      />
      <div
        style={{
          background: 'var(--coral)',
          borderRadius: 36,
          padding: 'clamp(48px, 6vw, 88px)',
          color: 'var(--surface-raised)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 56,
          alignItems: 'center',
        }}
      >
        <Reveal>
          <h2
            style={{
              fontSize: 'clamp(34px, 4.6vw, 64px)',
              lineHeight: 1,
              letterSpacing: '-0.035em',
              maxWidth: '14ch',
            }}
          >
            Tell us where you are with AI.
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, marginTop: 22, maxWidth: '44ch' }}>
            We reply within two business days with a clear, honest read, including when the honest
            answer is that you do not need us yet.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            style={{
              display: 'inline-block',
              color: 'var(--surface-raised)',
              fontWeight: 700,
              fontSize: 18,
              marginTop: 26,
              borderBottom: '2px solid rgba(248,244,236,.6)',
              paddingBottom: 2,
            }}
          >
            {CONTACT_EMAIL}
          </a>
        </Reveal>

        <Reveal delay={90}>
          <div
            style={{
              background: 'var(--cream)',
              borderRadius: 24,
              padding: 32,
              color: 'var(--charcoal)',
            }}
          >
            <form
              method="POST"
              action="/api/contact"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              {/* Honeypot: real users never fill this; bots that do are dropped server-side. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: 1,
                  height: 1,
                  opacity: 0,
                }}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <input
                  className="scu-field"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  aria-label="Your name"
                  placeholder="Your name"
                />
                <input
                  className="scu-field"
                  type="text"
                  name="company"
                  autoComplete="organization"
                  aria-label="Company"
                  placeholder="Company"
                />
              </div>

              <input
                className="scu-field"
                type="email"
                name="email"
                required
                autoComplete="email"
                aria-label="Work email"
                placeholder="Work email"
              />

              <select
                className="scu-field"
                name="timeline"
                defaultValue=""
                aria-label="When could you start?"
              >
                <option value="" disabled>
                  When could you start?
                </option>
                <option value="ASAP">ASAP</option>
                <option value="This quarter">This quarter</option>
                <option value="Exploring">Exploring</option>
              </select>

              <textarea
                className="scu-field"
                name="message"
                required
                rows={4}
                aria-label="Where are you with AI today?"
                placeholder="Where are you with AI today? What's slow, manual, or unclear?"
                style={{ resize: 'vertical', minHeight: 110 }}
              />

              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} />

              <button
                type="submit"
                className="scu-pill"
                style={{
                  fontSize: 16,
                  padding: '16px 30px',
                  marginTop: 4,
                  justifyContent: 'center',
                }}
              >
                Book your 30 minutes <span aria-hidden="true">→</span>
              </button>

              <p style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.5 }}>
                After you submit, we book your 30 minutes on Cal.com. NDAs welcome from the first
                call. See how we handle your details in our{' '}
                <Link href="/privacy" style={{ color: 'var(--coral)', fontWeight: 600 }}>
                  privacy note
                </Link>
                .
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
