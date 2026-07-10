import { Reveal } from '@/components/reveal'

const TECH_ROWS = [
  {
    head: 'APIs',
    body: 'OpenAI and Anthropic compatible API surfaces. Existing tools and integrations point at Hive without modification.',
  },
  {
    head: 'Tools / MCP',
    body: 'A centrally administered tool catalog over the Model Context Protocol connects agents to case management, registries, and internal databases.',
  },
  {
    head: 'Identity',
    body: 'SSO via SAML and OIDC against the identity system you already run. RBAC scoped to departments and users, with feature gating.',
  },
  {
    head: 'Audit',
    body: 'Audit logging with row level security, so every action is attributable, plus cold archive retention for long term records.',
  },
  {
    head: 'Data plane',
    body: 'PostgreSQL with pgvector for retrieval, S3 compatible object storage, all self hosted.',
  },
  {
    head: 'Sandboxing',
    body: 'Rootless server sandbox with per user resource limits and egress allowlists; native OS sandboxing on desktop, same central policy.',
  },
]

const ARCH_LAYERS = [
  {
    title: 'Users and apps',
    body: 'Chat and agent UI, desktop agent app, OpenAI and Anthropic API clients',
    dot: 'var(--blue)',
  },
  {
    title: 'API and orchestration',
    body: 'Authentication, rate limiting, routing, streaming, RBAC, moderation, audit logging',
    dot: 'var(--coral)',
  },
  {
    title: 'Model routing',
    body: 'Directs each request to configured models, local self hosted models by default',
    dot: 'var(--gold)',
  },
  {
    title: 'Local models',
    body: 'Tiered LLMs, safety guard model, embeddings, speech, and image generation',
    dot: 'var(--teal)',
  },
  {
    title: 'Self hosted data plane',
    body: 'PostgreSQL with pgvector, S3 compatible storage, SAML and OIDC single sign on',
    dot: 'var(--muted)',
  },
]

export function Architecture() {
  return (
    <section
      id="architecture"
      style={{ maxWidth: 1320, margin: '0 auto', padding: '120px 16px 0' }}
    >
      <div
        style={{
          background: 'var(--charcoal)',
          borderRadius: 30,
          padding: 'clamp(40px, 5vw, 80px)',
          color: 'var(--surface-raised)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(40px, 5vw, 72px)',
            alignItems: 'start',
          }}
        >
          <Reveal>
            <div
              style={{
                fontSize: 13,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                fontWeight: 600,
              }}
            >
              For engineers
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 48px)', marginTop: 16 }}>
              Everything inside your boundary.
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                color: 'rgba(248,244,236,.85)',
                marginTop: 18,
                maxWidth: '46ch',
              }}
            >
              One compact stack, the same architecture from a single desk side unit to a national
              scale cluster. In strict sovereign mode, all external egress is blocked at the network
              policy level for a provable air gap.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30 }}>
              {TECH_ROWS.map((row) => (
                <div
                  key={row.head}
                  style={{
                    display: 'flex',
                    gap: 14,
                    alignItems: 'flex-start',
                    borderTop: '1px solid rgba(248,244,236,.12)',
                    paddingTop: 14,
                  }}
                >
                  <div
                    style={{
                      flex: 'none',
                      fontWeight: 800,
                      fontSize: 13,
                      color: 'var(--gold)',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      width: 118,
                      paddingTop: 2,
                    }}
                  >
                    {row.head}
                  </div>
                  <div style={{ fontSize: 15, lineHeight: 1.55, color: 'rgba(248,244,236,.82)' }}>
                    {row.body}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              style={{
                border: '1.5px dashed rgba(217,165,59,.55)',
                borderRadius: 22,
                padding: 22,
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -11,
                  left: 24,
                  background: 'var(--charcoal)',
                  padding: '0 10px',
                  fontSize: 12,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'var(--gold)',
                }}
              >
                Customer controlled infrastructure
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {ARCH_LAYERS.map((layer) => (
                  <div
                    key={layer.title}
                    style={{
                      background: 'rgba(248,244,236,.06)',
                      border: '1px solid rgba(248,244,236,.12)',
                      borderRadius: 14,
                      padding: '16px 18px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span
                        style={{
                          flex: 'none',
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          background: layer.dot,
                        }}
                      />
                      <span style={{ fontWeight: 700, fontSize: '15.5px' }}>{layer.title}</span>
                    </div>
                    <div
                      style={{
                        fontSize: '13.5px',
                        lineHeight: 1.5,
                        color: 'rgba(248,244,236,.7)',
                        marginTop: 5,
                        paddingLeft: 20,
                      }}
                    >
                      {layer.body}
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    border: '1px solid rgba(158,59,59,.6)',
                    background: 'rgba(158,59,59,.14)',
                    borderRadius: 14,
                    padding: '13px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      flex: 'none',
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: 'var(--maroon)',
                    }}
                  />
                  <span
                    style={{ fontSize: '13.5px', fontWeight: 600, color: 'rgba(248,244,236,.85)' }}
                  >
                    Strict sovereign mode: all external egress blocked at the network policy layer
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
