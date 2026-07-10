import { Reveal } from '@/components/reveal'
import { getClients } from '@/lib/content'

/**
 * Clients row. Server component: pulls seeded clients from the CMS and renders
 * name + place. getClients() returns [] on any data-layer failure, so the row
 * simply renders empty rather than breaking the page.
 */
export async function Clients() {
  const clients = await getClients()

  return (
    <section
      id="clients"
      style={{ maxWidth: 1180, margin: '0 auto', padding: '96px 28px 0', textAlign: 'center' }}
    >
      <Reveal className="section-label">Clients</Reveal>

      <Reveal delay={80}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '20px 56px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 26,
          }}
        >
          {clients.map((client) => (
            <span
              key={client.id}
              style={{
                fontWeight: 700,
                fontSize: 24,
                color: 'var(--ink-soft)',
                whiteSpace: 'nowrap',
              }}
            >
              {client.name}
              {client.place ? (
                <span
                  style={{ fontWeight: 500, fontSize: 14, color: 'var(--muted)', marginLeft: 7 }}
                >
                  {client.place}
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.6,
            color: 'var(--ink-soft)',
            maxWidth: '56ch',
            margin: '28px auto 0',
          }}
        >
          Most of our engagements are under NDA. Our clients work in sensitive industries and stay
          unnamed by design. These are the few we can show.
        </p>
      </Reveal>
    </section>
  )
}
