import type { Metadata } from 'next'
import Link from 'next/link'

import { Reveal } from '@/components/reveal'
import { Shape, type ShapeKind } from '@/components/shapes'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { getWorks, getWritings } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

import styles from './insights.module.css'

const NAV_ITEMS = [
  { label: 'Services', href: '/#services' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Company', href: '/#company' },
  { label: 'Hive', href: '/hive' },
  { label: 'Insights', href: '/insights' },
]
const NAV_CTA = { label: 'Start a conversation', href: '/#contact' }

const HIVE_PILLARS = [
  {
    title: 'Your infrastructure',
    body: 'Runs on your servers or your private cloud. Fully air-gappable when it has to be.',
    dot: 'var(--teal)',
  },
  {
    title: 'Your data, your jurisdiction',
    body: 'Nothing leaves your walls. Every access is logged and auditable.',
    dot: 'var(--gold)',
  },
  {
    title: 'Your choice of models',
    body: 'Open or licensed models, swapped as the field moves. No lock-in.',
    dot: 'var(--coral)',
  },
]

// Decorative palette + shape cycle for work tiles (works carry no image field).
const TILE_COLORS = ['var(--teal)', 'var(--coral)', 'var(--gold)', 'var(--blue)']
const TILE_SHAPES: ShapeKind[] = ['circle', 'arch', 'rsq', 'leaf']

const DATE_FMT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatDate(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '' : DATE_FMT.format(date)
}

export const metadata: Metadata = buildMetadata({
  title: 'Insights | S Cubed Technology',
  description:
    "Selected work, writing from real engagements, and Hive, the sovereign AI system we're building now.",
  path: '/insights',
  ogImage: '/og/insights.png',
})

export default async function InsightsPage() {
  const [works, writings] = await Promise.all([getWorks(), getWritings()])

  return (
    <>
      <SiteNav items={NAV_ITEMS} cta={NAV_CTA} />

      <main>
        {/* Page header */}
        <header style={{ maxWidth: 1180, margin: '0 auto', padding: '160px 28px 0' }}>
          <Reveal className="section-label">Insights</Reveal>
          <Reveal delay={80}>
            <h1 style={{ maxWidth: '18ch', marginTop: 16, fontSize: 'clamp(36px, 5vw, 68px)' }}>
              Work, writing, and what we&rsquo;re building.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                maxWidth: '52ch',
                marginTop: 22,
              }}
            >
              The projects we can show, the ideas we keep coming back to, and Hive, the sovereign AI
              system we&rsquo;re building now.
            </p>
          </Reveal>
        </header>

        {/* Hive feature block */}
        <section style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 16px 0' }}>
          <Reveal>
            <div
              style={{
                background: 'var(--charcoal)',
                borderRadius: 30,
                padding: 'clamp(40px, 6vw, 88px)',
                color: 'var(--surface-raised)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 48,
                alignItems: 'center',
              }}
            >
              <div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 9,
                    background: 'rgba(46, 156, 142, 0.18)',
                    border: '1px solid rgba(46, 156, 142, 0.5)',
                    borderRadius: 100,
                    padding: '8px 18px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--teal)' }}
                  />
                  <span
                    style={{
                      fontSize: 13,
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      fontWeight: 700,
                      color: '#7fd4c8',
                    }}
                  >
                    Building now
                  </span>
                </span>
                <h2 style={{ fontSize: 'clamp(44px, 6vw, 84px)', lineHeight: 0.98, marginTop: 22 }}>
                  Hive
                </h2>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(19px, 2vw, 24px)',
                    color: 'var(--gold)',
                    marginTop: 12,
                  }}
                >
                  A sovereign AI system.
                </p>
                <p
                  style={{
                    fontSize: 18,
                    lineHeight: 1.65,
                    color: 'rgba(248, 244, 236, 0.85)',
                    marginTop: 18,
                    maxWidth: '48ch',
                  }}
                >
                  AI that runs entirely inside your walls. Hive brings models, retrieval, and
                  orchestration onto infrastructure you own, so sensitive data never leaves your
                  control or your jurisdiction. Built for the industries we know best: finance,
                  healthcare, and the public sector.
                </p>
                <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                  <Link
                    href="/hive"
                    className="scu-pill"
                    style={{ background: 'var(--teal)', color: 'var(--charcoal)' }}
                  >
                    Explore Hive <span className={styles.arrow}>&rarr;</span>
                  </Link>
                  <a
                    href="mailto:contact@scubed.co?subject=Hive%20waitlist"
                    className="scu-pill"
                    style={{
                      background: 'transparent',
                      color: 'currentColor',
                      border: '1px solid currentColor',
                    }}
                  >
                    Join the waitlist
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {HIVE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    style={{
                      display: 'flex',
                      gap: 18,
                      alignItems: 'flex-start',
                      background: 'rgba(248, 244, 236, 0.06)',
                      border: '1px solid rgba(248, 244, 236, 0.12)',
                      borderRadius: 18,
                      padding: '20px 22px',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: pillar.dot,
                        marginTop: 5,
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 17 }}>{pillar.title}</div>
                      <div
                        style={{
                          fontSize: 15,
                          lineHeight: 1.5,
                          color: 'rgba(248, 244, 236, 0.75)',
                          marginTop: 4,
                        }}
                      >
                        {pillar.body}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Selected work */}
        <section id="work" style={{ maxWidth: 1320, margin: '0 auto', padding: '130px 16px 0' }}>
          <Reveal as="h2">Selected work</Reveal>
          <Reveal delay={80}>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                maxWidth: '56ch',
                marginTop: 14,
              }}
            >
              Most case details are under NDA. We&rsquo;re glad to walk through relevant work on a
              call.
            </p>
          </Reveal>

          {works.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                gap: 20,
                marginTop: 44,
              }}
            >
              {works.map((work, index) => {
                const card = (
                  <>
                    <div
                      className={styles.workTile}
                      style={{
                        width: '100%',
                        aspectRatio: '4 / 3',
                        borderRadius: 22,
                        background: 'var(--sand)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Shape
                        kind={TILE_SHAPES[index % TILE_SHAPES.length]}
                        color={TILE_COLORS[index % TILE_COLORS.length]}
                        size={78}
                        className="scu-float"
                      />
                    </div>
                    <div style={{ marginTop: 16 }}>
                      <div style={{ fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em' }}>
                        {work.title}
                      </div>
                      <div
                        style={{
                          fontSize: 14,
                          color: 'var(--muted)',
                          fontWeight: 600,
                          marginTop: 4,
                        }}
                      >
                        {work.description}
                      </div>
                      {work.outcomeValue && (
                        <div style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 6 }}>
                          <strong style={{ color: 'var(--charcoal)' }}>{work.outcomeValue}</strong>
                          {work.outcomeLabel ? ` ${work.outcomeLabel}` : ''}
                        </div>
                      )}
                    </div>
                  </>
                )

                return (
                  <Reveal key={work.id}>
                    {work.link ? (
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'flex', flexDirection: 'column' }}
                      >
                        {card}
                      </a>
                    ) : (
                      card
                    )}
                  </Reveal>
                )
              })}
            </div>
          )}
        </section>

        {/* Writing */}
        <section id="writing" style={{ maxWidth: 1180, margin: '0 auto', padding: '130px 28px 0' }}>
          <Reveal as="h2">Writing</Reveal>
          <Reveal delay={80}>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                maxWidth: '56ch',
                marginTop: 14,
              }}
            >
              Notes from real engagements: what we learned, and what we&rsquo;d do again.
            </p>
          </Reveal>

          {writings.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: 36,
                borderTop: '1.5px solid var(--line)',
              }}
            >
              {writings.map((writing) => (
                <Reveal key={writing.id}>
                  <Link
                    href={`/writing/${writing.slug}`}
                    className={styles.post}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 32,
                      padding: '28px 18px',
                      borderBottom: '1.5px solid var(--line)',
                      borderRadius: 14,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ maxWidth: '64ch' }}>
                      <div style={{ fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em' }}>
                        {writing.title} <span className={styles.arrow}>&rarr;</span>
                      </div>
                      <div
                        style={{
                          fontSize: '15.5px',
                          lineHeight: 1.55,
                          color: 'var(--ink-soft)',
                          marginTop: 6,
                        }}
                      >
                        {writing.excerpt}
                      </div>
                    </div>
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: 8,
                      }}
                    >
                      {writing.tag && (
                        <span
                          style={{
                            background: 'var(--sand)',
                            borderRadius: 100,
                            padding: '8px 16px',
                            fontSize: 13,
                            fontWeight: 700,
                            color: 'var(--ink-soft)',
                            letterSpacing: '0.5px',
                          }}
                        >
                          {writing.tag}
                        </span>
                      )}
                      <time
                        dateTime={writing.publishedDate}
                        style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}
                      >
                        {formatDate(writing.publishedDate)}
                      </time>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
