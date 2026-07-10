import { Reveal } from '@/components/reveal'

const PILOT_COLS = [
  {
    head: 'The problem',
    body: 'Staff were relying on free or personal consumer AI accounts, sending sensitive material to third party clouds that train on conversations by default and can be compelled to produce them.',
  },
  {
    head: 'The deployment',
    body: 'The full Hive Enterprise stack installed on premises on each client’s own servers, running local models with document retrieval over their own records, integrated with their existing single sign on.',
  },
  {
    head: 'The posture',
    body: 'Strict sovereign configuration: external egress blocked at the network policy level, every action logged and attributable, all data inside each client’s own jurisdiction and keys.',
  },
]

export function Pilot() {
  return (
    <section id="pilot" style={{ maxWidth: 1320, margin: '0 auto', padding: '120px 16px 0' }}>
      <div
        style={{ background: 'var(--sand)', borderRadius: 30, padding: 'clamp(40px, 5vw, 72px)' }}
      >
        <Reveal>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              background: 'rgba(46,156,142,.14)',
              border: '1px solid rgba(46,156,142,.45)',
              borderRadius: 100,
              padding: '8px 18px',
            }}
          >
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--teal)' }} />
            <span
              style={{
                fontSize: 13,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                fontWeight: 700,
                color: '#1f7a6e',
              }}
            >
              Pilot in progress
            </span>
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 46px)', marginTop: 20, maxWidth: '30ch' }}>
            Hive Enterprise is being piloted with a fintech in Canada and a government agency in
            Bangladesh.
          </h2>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 44,
            marginTop: 44,
          }}
        >
          {PILOT_COLS.map((col) => (
            <Reveal key={col.head}>
              <div
                style={{
                  fontSize: 13,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  fontWeight: 600,
                }}
              >
                {col.head}
              </div>
              <p
                style={{
                  fontSize: '16.5px',
                  lineHeight: 1.62,
                  color: 'var(--charcoal)',
                  marginTop: 12,
                }}
              >
                {col.body}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p style={{ fontSize: '13.5px', color: 'var(--muted)', marginTop: 36, lineHeight: 1.5 }}>
            Client identities withheld under NDA. Hive is designed to support data residency and
            organizational control; validate against your own legal and audit requirements.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
