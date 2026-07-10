import { Reveal } from '@/components/reveal'

const LINKEDIN_URL = 'https://www.linkedin.com/in/sakibsadmanshajib/'

export function Company() {
  return (
    <section id="company" style={{ maxWidth: 1320, margin: '0 auto', padding: '130px 16px 0' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 24,
          alignItems: 'stretch',
        }}
      >
        <Reveal>
          <div
            style={{
              height: '100%',
              background: 'var(--sand)',
              borderRadius: 30,
              padding: 'clamp(40px, 4.5vw, 64px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div className="section-label">Company</div>
            <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 46px)', marginTop: 18 }}>
              Operating from Canada and Bangladesh.
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                color: 'var(--ink-soft)',
                marginTop: 20,
                maxWidth: '52ch',
              }}
            >
              Two bases, one team. Senior engineers across North American and Asian time zones, with
              overlap for your working day wherever you are, and delivery that keeps handoffs
              moving.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <span style={pill}>🇨🇦 Canada</span>
              <span style={pill}>🇧🇩 Bangladesh</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div
            style={{
              height: '100%',
              background: 'var(--charcoal)',
              borderRadius: 30,
              padding: 'clamp(40px, 4.5vw, 56px)',
              color: 'var(--surface-raised)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 132,
                height: 132,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--coral), var(--gold))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--charcoal)',
                fontWeight: 800,
                fontSize: 44,
                letterSpacing: '-0.02em',
              }}
            >
              SS
            </div>
            <div className="section-label" style={{ color: 'var(--gold)', marginTop: 26 }}>
              Founder
            </div>
            <h3
              style={{
                fontSize: 'clamp(24px, 2.4vw, 32px)',
                letterSpacing: '-0.02em',
                marginTop: 10,
              }}
            >
              Sakib Sadman Shajib
            </h3>
            <p
              style={{
                fontSize: 16,
                lineHeight: 1.6,
                color: 'rgba(248,244,236,.8)',
                marginTop: 12,
                maxWidth: '40ch',
              }}
            >
              Engineer first. Sakib has shipped AI and commerce systems for teams from Tokyo to
              Toronto, and still reviews every engagement personally.
            </p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="scu-pill"
              style={{
                marginTop: 26,
                background: 'rgba(248,244,236,.12)',
                color: 'var(--surface-raised)',
                fontSize: 15,
                padding: '12px 24px',
              }}
            >
              LinkedIn <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const pill = {
  background: 'var(--surface-raised)',
  border: '1.5px solid var(--line)',
  borderRadius: 100,
  padding: '9px 18px',
  fontSize: 14,
  fontWeight: 600,
  color: 'var(--ink-soft)',
} as const
