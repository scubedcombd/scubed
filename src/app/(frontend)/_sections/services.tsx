import { Reveal } from '@/components/reveal'

interface Service {
  title: string
  body: string
  dot: string
}

const SERVICES: Service[] = [
  {
    title: 'AI strategy & review',
    body: "Find where AI actually pays off in your business, and where it doesn't. Honest, prioritized, and independent of what we'd build.",
    dot: 'var(--teal)',
  },
  {
    title: 'Machine learning engineering',
    body: 'Models, pipelines, and evaluation built for production: monitored, versioned, and efficient to run. Not demo-ware.',
    dot: 'var(--coral)',
  },
  {
    title: 'Full-stack engineering',
    body: "The product around the model: web, mobile, APIs, and infrastructure. It puts the AI in users' hands, not a notebook.",
    dot: 'var(--blue)',
  },
]

export function Services() {
  return (
    <section id="services" style={{ maxWidth: 1180, margin: '0 auto', padding: '130px 28px 0' }}>
      <Reveal>
        <h2 style={{ maxWidth: '22ch' }}>Three disciplines, one practice.</h2>
      </Reveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: 48,
          marginTop: 56,
        }}
      >
        {SERVICES.map((service, index) => (
          <Reveal key={service.title} delay={index * 90}>
            <div
              style={{
                width: 44,
                height: 22,
                borderRadius: '22px 22px 0 0',
                background: service.dot,
              }}
            />
            <h3 style={{ fontSize: 25, marginTop: 22, letterSpacing: '-0.01em' }}>
              {service.title}
            </h3>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-soft)', marginTop: 12 }}>
              {service.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
