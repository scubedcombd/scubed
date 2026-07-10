import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ComponentProps } from 'react'

import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { BOOKING_URL } from '@/lib/constants'
import { getWriting, getWritings } from '@/lib/content'
import { JsonLd, articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo'

import styles from './article.module.css'

const NAV_ITEMS = [
  { label: 'Services', href: '/#services' },
  { label: 'Hive', href: '/hive' },
  { label: 'Insights', href: '/insights' },
]
const NAV_CTA = { label: 'Book a call', href: BOOKING_URL }

// Only published slugs are pre-rendered; any other slug (drafts, unknown) 404s.
export const dynamicParams = false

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

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const writings = await getWritings()
  return writings.map((writing) => ({ slug: writing.slug }))
}

interface ArticleParams {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ArticleParams): Promise<Metadata> {
  const { slug } = await params
  const writing = await getWriting(slug)
  if (!writing) return { title: 'Writing | S Cubed Technology' }
  return buildMetadata({
    title: `${writing.title} | S Cubed Technology`,
    description: writing.excerpt,
    path: `/writing/${writing.slug}`,
    type: 'article',
    publishedTime: writing.publishedDate,
  })
}

export default async function ArticlePage({ params }: ArticleParams) {
  const { slug } = await params
  const writing = await getWriting(slug)
  if (!writing) notFound()

  const kicker = [writing.tag, formatDate(writing.publishedDate)].filter(Boolean).join('  ·  ')

  return (
    <>
      <JsonLd data={articleJsonLd(writing)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Insights', path: '/insights' },
          { name: writing.title, path: `/writing/${writing.slug}` },
        ])}
      />
      <SiteNav items={NAV_ITEMS} cta={NAV_CTA} />

      <main>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '150px 28px 0' }}>
          <Reveal className="section-label">{kicker}</Reveal>
          <Reveal delay={80}>
            <h1 style={{ fontSize: 'clamp(34px, 4.6vw, 60px)', marginTop: 16, maxWidth: '20ch' }}>
              {writing.title}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p
              style={{
                fontSize: 22,
                lineHeight: 1.55,
                color: 'var(--ink-soft)',
                marginTop: 22,
                maxWidth: '60ch',
              }}
            >
              {writing.excerpt}
            </p>
          </Reveal>

          <hr
            style={{
              border: 0,
              borderTop: '1.5px solid var(--line)',
              margin: '40px 0 44px',
            }}
          />

          {writing.body && (
            <RichText
              className={styles.body}
              data={writing.body as unknown as ComponentProps<typeof RichText>['data']}
            />
          )}

          {/* Footer CTA */}
          <div
            style={{
              marginTop: 72,
              background: 'var(--sand)',
              borderRadius: 24,
              padding: 'clamp(32px, 4vw, 48px)',
            }}
          >
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
              Have a project that fits how we work?
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                marginTop: 12,
                maxWidth: '52ch',
              }}
            >
              Every engagement starts with a short, fixed-scope review. Book a call and we&rsquo;ll
              tell you honestly whether we can help.
            </p>
            <div style={{ marginTop: 26 }}>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="scu-pill">
                Book a call
              </a>
            </div>
          </div>

          <div style={{ marginTop: 56, marginBottom: 24 }}>
            <Link href="/insights" className="scu-link" style={{ fontWeight: 600 }}>
              &larr; Insights
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter />
    </>
  )
}
