import { Reveal } from '@/components/reveal'

interface ReviewStep {
  n: string
  title: string
  body: string
  dot: string
}

const REVIEW_STEPS: ReviewStep[] = [
  {
    n: '1',
    title: 'Audit',
    body: 'Two weeks inside your data, systems, and workflows, under NDA from day one.',
    dot: 'var(--gold)',
  },
  {
    n: '2',
    title: 'Roadmap',
    body: 'A prioritized plan with effort and impact for each opportunity. Build, buy, or skip.',
    dot: 'var(--teal)',
  },
  {
    n: '3',
    title: 'Build (optional)',
    body: 'Keep the roadmap and run with it, or have the same team that wrote it build it.',
    dot: 'var(--coral)',
  },
]

export function AiReview() {
  return (
    <section id="review" style={{ maxWidth: 1320, margin: '0 auto', padding: '130px 16px 0' }}>
      <div
        style={{
          background: 'var(--charcoal)',
          borderRadius: 30,
          padding: 'clamp(48px, 6vw, 88px)',
          color: 'var(--surface-raised)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 56,
          alignItems: 'center',
        }}
      >
        <Reveal>
          <div className="section-label" style={{ color: 'var(--gold)' }}>
            Where most clients start
          </div>
          <h2 style={{ marginTop: 18 }}>The AI Review</h2>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              color: 'rgba(248,244,236,.85)',
              marginTop: 20,
              maxWidth: '50ch',
            }}
          >
            A fixed-scope engagement. We audit your data, systems, and workflows, then hand you a
            prioritized roadmap: what to build, what to buy, and what to skip. Build it with us, or
            take it anywhere.
          </p>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.6,
              color: 'rgba(248,244,236,.6)',
              marginTop: 16,
              maxWidth: '50ch',
            }}
          >
            Engagement models vary: hourly, fixed, or outcome linked. Scoped on the call.
          </p>
          <a
            href="#contact"
            className="scu-pill"
            style={{ marginTop: 34, fontSize: 16, padding: '15px 30px' }}
          >
            Request a review <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <Reveal delay={90}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {REVIEW_STEPS.map((step) => (
              <div
                key={step.n}
                style={{
                  display: 'flex',
                  gap: 18,
                  alignItems: 'flex-start',
                  background: 'rgba(248,244,236,.06)',
                  border: '1px solid rgba(248,244,236,.1)',
                  borderRadius: 18,
                  padding: '20px 22px',
                }}
              >
                <div
                  style={{
                    flex: 'none',
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: step.dot,
                    color: 'var(--charcoal)',
                    fontWeight: 800,
                    fontSize: 15,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {step.n}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 17 }}>{step.title}</div>
                  <div
                    style={{
                      fontSize: 15,
                      lineHeight: 1.5,
                      color: 'rgba(248,244,236,.75)',
                      marginTop: 4,
                    }}
                  >
                    {step.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
