import { Reveal } from '@/components/reveal'

const WHY_ITEMS = [
  {
    title: 'Access is political',
    body: 'Frontier model access has already been suspended and selectively restored by government directive. Rent a foreign model and you inherit that exposure.',
    dot: 'var(--maroon)',
  },
  {
    title: 'The category is proven',
    body: 'Air-gapped government AI now has reference architectures from the largest players. Hive brings that category to ministry and enterprise scale budgets.',
    dot: 'var(--gold)',
  },
  {
    title: 'Ownership compounds',
    body: 'Self-hosted infrastructure lets you fine-tune and eventually train your own specialized models instead of depending on any external lab indefinitely.',
    dot: 'var(--teal)',
  },
]

export function WhySovereign() {
  return (
    <section id="why" style={{ maxWidth: 1180, margin: '0 auto', padding: '120px 28px 0' }}>
      <Reveal>
        <div className="section-label" style={{ letterSpacing: '1.5px' }}>
          Why sovereign AI
        </div>
      </Reveal>
      <Reveal delay={100}>
        <h2 style={{ maxWidth: '26ch', marginTop: 16 }}>
          Frontier AI is becoming an instrument of national policy.
        </h2>
      </Reveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 48,
          marginTop: 52,
        }}
      >
        {WHY_ITEMS.map((item) => (
          <Reveal key={item.title}>
            <div
              style={{ width: 44, height: 22, borderRadius: '22px 22px 0 0', background: item.dot }}
            />
            <h3 style={{ fontSize: 22, marginTop: 20 }}>{item.title}</h3>
            <p
              style={{
                fontSize: '16.5px',
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                marginTop: 10,
              }}
            >
              {item.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
