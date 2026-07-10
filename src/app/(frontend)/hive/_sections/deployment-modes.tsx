import type { CSSProperties } from 'react'

import { Reveal } from '@/components/reveal'

import { ENTERPRISE_HREF, WAITLIST_HREF } from './ctas'

const CLOUD_POINTS = [
  'Assistant, coding agent, and knowledge work in one workspace',
  'Hosted and operated by S Cubed at hive.scubed.co',
  'Usage-based billing: pay for the tokens and credits you use',
  'Live in early access, waitlist open now',
]

const ENTERPRISE_POINTS = [
  'Runs on your servers or private cloud, fully air-gappable',
  'Your keys, your identity systems, your jurisdiction',
  'License-based: includes updates, refreshed models, and maintenance',
  'One-command install on ordinary Ubuntu or Debian servers',
]

function PointList({ points, dot, color }: { points: string[]; dot: string; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 26, flex: 1 }}>
      {points.map((point) => (
        <div key={point} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span
            style={{
              flex: 'none',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: dot,
              marginTop: 8,
            }}
          />
          <span style={{ fontSize: 16, lineHeight: 1.55, color }}>{point}</span>
        </div>
      ))}
    </div>
  )
}

const badgeBase: CSSProperties = {
  borderRadius: 100,
  padding: '7px 15px',
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: '.5px',
}

const cardBase: CSSProperties = {
  height: '100%',
  borderRadius: 30,
  padding: 'clamp(36px, 4vw, 56px)',
  display: 'flex',
  flexDirection: 'column',
}

const cardHead: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  flexWrap: 'wrap',
}

export function DeploymentModes() {
  return (
    <section id="modes" style={{ maxWidth: 1320, margin: '0 auto', padding: '120px 16px 0' }}>
      <Reveal>
        <h2 style={{ textAlign: 'center' }}>Two ways to run Hive.</h2>
      </Reveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
          marginTop: 52,
        }}
      >
        <Reveal>
          <div style={{ ...cardBase, background: 'var(--sand)' }}>
            <div style={cardHead}>
              <h3 style={{ fontSize: 32, letterSpacing: '-0.02em' }}>Hive</h3>
              <span
                style={{
                  ...badgeBase,
                  background: 'var(--surface-raised)',
                  border: '1.5px solid var(--line)',
                  color: 'var(--muted)',
                }}
              >
                EARLY ACCESS
              </span>
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-soft)', marginTop: 14 }}>
              Hosted by us, open to anyone. The same assistant, coding, and knowledge work
              capability as the big consumer AI products, billed for what you use.
            </p>
            <PointList points={CLOUD_POINTS} dot="var(--coral)" color="var(--charcoal)" />
            <a
              href={WAITLIST_HREF}
              className="scu-pill"
              style={{
                alignSelf: 'flex-start',
                marginTop: 30,
                background: 'var(--charcoal)',
                color: 'var(--surface-raised)',
                fontSize: 16,
                padding: '14px 28px',
              }}
            >
              Join the waitlist <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            style={{ ...cardBase, background: 'var(--charcoal)', color: 'var(--surface-raised)' }}
          >
            <div style={cardHead}>
              <h3 style={{ fontSize: 32, letterSpacing: '-0.02em' }}>Hive Enterprise</h3>
              <span
                style={{
                  ...badgeBase,
                  background: 'rgba(46,156,142,.18)',
                  border: '1px solid rgba(46,156,142,.5)',
                  color: '#7fd4c8',
                }}
              >
                IN PILOT
              </span>
            </div>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.6,
                color: 'rgba(248,244,236,.85)',
                marginTop: 14,
              }}
            >
              For sensitive industries that need control. The full platform installed on
              infrastructure you own, deeply customizable, and air-gappable when it has to be.
            </p>
            <PointList points={ENTERPRISE_POINTS} dot="var(--teal)" color="rgba(248,244,236,.92)" />
            <a
              href={ENTERPRISE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="scu-pill"
              style={{
                alignSelf: 'flex-start',
                marginTop: 30,
                background: 'var(--teal)',
                color: 'var(--charcoal)',
                fontSize: 16,
                padding: '14px 28px',
              }}
            >
              Talk to us <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
