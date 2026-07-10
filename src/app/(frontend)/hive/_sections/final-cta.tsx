import { Reveal } from '@/components/reveal'

import { ENTERPRISE_HREF, WAITLIST_HREF } from './ctas'

/**
 * Coral CTA panel. Text and the secondary button use charcoal (not the mock's
 * cream) so contrast clears WCAG AA on coral, matching the --cta-text decision.
 */
export function FinalCta() {
  return (
    <section id="cta" style={{ maxWidth: 1320, margin: '120px auto 0', padding: '0 16px' }}>
      <div
        style={{
          background: 'var(--coral)',
          borderRadius: 36,
          padding: 'clamp(48px, 6vw, 88px)',
          color: 'var(--charcoal)',
          textAlign: 'center',
        }}
      >
        <Reveal>
          <h2
            style={{
              fontSize: 'clamp(34px, 4.6vw, 64px)',
              lineHeight: 1,
              letterSpacing: '-0.035em',
              maxWidth: '20ch',
              margin: '0 auto',
            }}
          >
            Run AI you actually own.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              marginTop: 20,
              maxWidth: '52ch',
              marginInline: 'auto',
            }}
          >
            Join the Hive waitlist, or talk to us about an Enterprise pilot on one real workflow.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div
            style={{
              display: 'flex',
              gap: 14,
              marginTop: 36,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <a
              href={WAITLIST_HREF}
              className="scu-pill"
              style={{
                background: 'var(--charcoal)',
                color: 'var(--surface-raised)',
                fontSize: 16,
                padding: '15px 30px',
              }}
            >
              Join the waitlist <span aria-hidden="true">→</span>
            </a>
            <a
              href={ENTERPRISE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="scu-pill"
              style={{
                background: 'var(--surface-raised)',
                color: 'var(--charcoal)',
                fontSize: 16,
                padding: '15px 30px',
              }}
            >
              Discuss an Enterprise pilot
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
