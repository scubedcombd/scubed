import { Reveal } from '@/components/reveal'

interface Industry {
  title: string
  body: string
  color: string
  radius: string
}

const INDUSTRIES: Industry[] = [
  {
    title: 'Fintech & banking',
    body: 'Fraud detection, credit models, and automated back-office workflows.',
    color: 'var(--gold)',
    radius: '160px 160px 28px 28px',
  },
  {
    title: 'Healthcare & life sciences',
    body: 'Clinical NLP, imaging models, and pipelines built for sensitive data.',
    color: 'var(--maroon)',
    radius: '28px',
  },
  {
    title: 'Logistics & supply chain',
    body: 'Forecasting, routing, and automation that keep operations moving.',
    color: 'var(--teal)',
    radius: '28px 28px 160px 160px',
  },
  {
    title: 'E-commerce & retail',
    body: 'Recommendations, demand prediction, and AI copilots for teams.',
    color: 'var(--blue)',
    radius: '28px',
  },
]

export function Industries() {
  return (
    <section style={{ maxWidth: 1320, margin: '0 auto', padding: '130px 16px 0' }}>
      <Reveal>
        <h2 style={{ textAlign: 'center', maxWidth: '24ch', margin: '0 auto' }}>
          Deep in the industries where data is sensitive.
        </h2>
      </Reveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: 20,
          marginTop: 56,
        }}
      >
        {INDUSTRIES.map((industry, index) => (
          <Reveal key={industry.title} delay={index * 80}>
            <div
              style={{
                background: industry.color,
                borderRadius: industry.radius,
                minHeight: 320,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: 34,
                color: 'var(--surface-raised)',
              }}
            >
              <h3 style={{ fontSize: 24, lineHeight: 1.1, letterSpacing: '-0.01em' }}>
                {industry.title}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.5, marginTop: 12, opacity: 0.92 }}>
                {industry.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
