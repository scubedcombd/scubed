import { Reveal } from '@/components/reveal'

const AGENTS = [
  {
    title: 'Coding agent',
    body: 'Reads and writes code, runs builds, tests, and lint tooling, and works with version control against your own codebases and internal tooling.',
    bg: 'var(--blue)',
  },
  {
    title: 'Knowledge work agent',
    body: 'Drafts and edits long form content, searches your own corpus, generates slide decks, and understands contracts, forms, and scanned PDFs via vision.',
    bg: 'var(--teal)',
  },
]

const CAPS = [
  {
    title: 'RAG on your corpus',
    body: 'Your documents chunked, embedded, and indexed for semantic search, entirely on your infrastructure.',
    dot: 'var(--coral)',
  },
  {
    title: 'Voice and image',
    body: 'The system reads answers aloud and generates images, all served by local models.',
    dot: 'var(--gold)',
  },
  {
    title: 'Fine-tuning',
    body: 'Adapt models to your domain on your own hardware, and keep the weights.',
    dot: 'var(--teal)',
  },
  {
    title: 'Sandboxed execution',
    body: 'Agents run real commands inside rootless containers with no access outside their workspace.',
    dot: 'var(--maroon)',
  },
]

export function Capabilities() {
  return (
    <section
      id="capabilities"
      style={{ maxWidth: 1320, margin: '0 auto', padding: '120px 16px 0' }}
    >
      <Reveal>
        <h2 style={{ maxWidth: '22ch' }}>Two agents, one engine.</h2>
      </Reveal>
      <Reveal delay={100}>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: 'var(--ink-soft)',
            maxWidth: '60ch',
            marginTop: 14,
          }}
        >
          The same category of capability as Claude Code and Codex style tools, running on your
          models, against your systems.
        </p>
      </Reveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
          marginTop: 44,
        }}
      >
        {AGENTS.map((agent) => (
          <Reveal key={agent.title}>
            <div
              style={{
                height: '100%',
                background: agent.bg,
                borderRadius: 30,
                padding: 'clamp(32px, 3.5vw, 48px)',
                color: 'var(--surface-raised)',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 22,
                  borderRadius: '22px 22px 0 0',
                  background: 'rgba(248,244,236,.9)',
                }}
              />
              <h3 style={{ fontSize: 26, letterSpacing: '-0.015em', marginTop: 20 }}>
                {agent.title}
              </h3>
              <p style={{ fontSize: '16.5px', lineHeight: 1.6, marginTop: 10, opacity: 0.92 }}>
                {agent.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div
        style={{
          background: 'var(--sand)',
          borderRadius: 24,
          padding: 'clamp(28px, 3.5vw, 40px)',
          marginTop: 20,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 20,
          }}
        >
          {CAPS.map((cap) => (
            <Reveal key={cap.title}>
              <div
                style={{
                  height: '100%',
                  background: 'var(--surface-raised)',
                  borderRadius: 22,
                  padding: 26,
                }}
              >
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: cap.dot }} />
                <h4
                  style={{ fontWeight: 700, fontSize: 18, marginTop: 14, letterSpacing: '-0.01em' }}
                >
                  {cap.title}
                </h4>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.55,
                    color: 'var(--ink-soft)',
                    marginTop: 6,
                  }}
                >
                  {cap.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
