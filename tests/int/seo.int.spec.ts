import { describe, it, expect, vi } from 'vitest'

// sitemap pulls writings from the content layer; mock it so no Payload config loads.
vi.mock('@/lib/content', () => ({ getWritings: vi.fn() }))

import { getWritings } from '@/lib/content'
import { buildMetadata, orgJsonLd, articleJsonLd, breadcrumbJsonLd, JsonLd } from '@/lib/seo'
import sitemap from '@/app/sitemap'

const SITE = 'https://scubed.co'

describe('buildMetadata', () => {
  it('builds canonical, OG url and defaults from a path', () => {
    const meta = buildMetadata({
      title: 'Hive, sovereign AI platform',
      description: 'Runs inside your walls.',
      path: '/hive',
    })

    expect(meta.metadataBase?.toString()).toBe(`${SITE}/`)
    expect(meta.alternates?.canonical).toBe('/hive')

    const og = meta.openGraph as Record<string, unknown>
    expect(og.url).toBe(`${SITE}/hive`)
    expect(og.siteName).toBe('S Cubed Technology')
    expect(og.type).toBe('website')

    const images = og.images as { url: string; width: number; height: number }[]
    expect(images[0].url).toBe('/og/default.png')
    expect(images[0].width).toBe(1200)
    expect(images[0].height).toBe(630)

    const tw = meta.twitter as Record<string, unknown>
    expect(tw.card).toBe('summary_large_image')
  })

  it('uses a custom OG image when given', () => {
    const meta = buildMetadata({
      title: 'Hive',
      description: 'd',
      path: '/hive',
      ogImage: '/og/hive.png',
    })
    const og = meta.openGraph as { images: { url: string }[] }
    expect(og.images[0].url).toBe('/og/hive.png')
  })

  it('emits an article variant with publishedTime', () => {
    const meta = buildMetadata({
      title: 'A post',
      description: 'd',
      path: '/writing/a-post',
      type: 'article',
      publishedTime: '2026-01-15',
    })
    const og = meta.openGraph as Record<string, unknown>
    expect(og.type).toBe('article')
    expect(og.publishedTime).toBe('2026-01-15')
  })
})

describe('orgJsonLd', () => {
  it('describes the organization with contact and logo', () => {
    const ld = orgJsonLd()
    expect(ld['@type']).toBe('Organization')
    expect(ld.name).toBe('S Cubed Technology')
    expect(ld.url).toBe(SITE)
    expect(ld.logo).toBe(`${SITE}/icon.svg`)
    expect(ld.contactPoint.email).toBe('contact@scubed.co')
    // empty sameAs is omitted, not an empty array
    expect('sameAs' in ld).toBe(false)
  })
})

describe('articleJsonLd', () => {
  it('maps a writing onto Article schema', () => {
    const ld = articleJsonLd({
      title: 'Sovereign AI in practice',
      slug: 'sovereign-ai-in-practice',
      excerpt: 'What we learned.',
      publishedDate: '2026-02-01',
      tag: 'AI',
    })
    expect(ld['@type']).toBe('Article')
    expect(ld.headline).toBe('Sovereign AI in practice')
    expect(ld.description).toBe('What we learned.')
    expect(ld.datePublished).toBe('2026-02-01')
    expect(ld.dateModified).toBe('2026-02-01')
    expect(ld.author['@type']).toBe('Organization')
    expect(ld.author.name).toBe('S Cubed Technology')
    expect(ld.publisher.logo.url).toBe(`${SITE}/icon.svg`)
    expect(ld.mainEntityOfPage).toBe(`${SITE}/writing/sovereign-ai-in-practice`)
    expect(ld.image).toBe(`${SITE}/og/default.png`)
  })
})

describe('breadcrumbJsonLd', () => {
  it('numbers items and makes URLs absolute', () => {
    const ld = breadcrumbJsonLd([
      { name: 'Insights', path: '/insights' },
      { name: 'A post', path: '/writing/a-post' },
    ])
    expect(ld['@type']).toBe('BreadcrumbList')
    expect(ld.itemListElement).toHaveLength(2)
    expect(ld.itemListElement[0]).toMatchObject({
      position: 1,
      name: 'Insights',
      item: `${SITE}/insights`,
    })
    expect(ld.itemListElement[1]).toMatchObject({
      position: 2,
      item: `${SITE}/writing/a-post`,
    })
  })
})

describe('JsonLd', () => {
  it('escapes < to prevent breaking out of the script tag', () => {
    const el = JsonLd({ data: { name: '</script><x>' } })
    const html = (el.props as { dangerouslySetInnerHTML: { __html: string } })
      .dangerouslySetInnerHTML.__html
    expect(html).not.toContain('</script>')
    expect(html).toContain('\\u003c')
  })
})

describe('sitemap', () => {
  it('lists static routes plus published writings, all on scubed.co', async () => {
    vi.mocked(getWritings).mockResolvedValue([
      {
        id: 1,
        title: 'First',
        slug: 'first-post',
        excerpt: 'e1',
        publishedDate: '2026-03-01',
        updatedAt: '2026-03-01',
        createdAt: '2026-03-01',
      },
      {
        id: 2,
        title: 'Second',
        slug: 'second-post',
        excerpt: 'e2',
        publishedDate: '2026-04-01',
        updatedAt: '2026-04-01',
        createdAt: '2026-04-01',
      },
    ] as Awaited<ReturnType<typeof getWritings>>)

    const entries = await sitemap()
    const urls = entries.map((e) => e.url)

    expect(urls).toContain(`${SITE}/`)
    expect(urls).toContain(`${SITE}/hive`)
    expect(urls).toContain(`${SITE}/insights`)
    expect(urls).toContain(`${SITE}/privacy`)
    expect(urls).toContain(`${SITE}/writing/first-post`)
    expect(urls).toContain(`${SITE}/writing/second-post`)

    // never the admin or api surface
    expect(urls.some((u) => u.includes('/admin') || u.includes('/api'))).toBe(false)

    for (const entry of entries) {
      expect(entry.url.startsWith(SITE)).toBe(true)
      const when = new Date(entry.lastModified as string | Date)
      expect(Number.isNaN(when.getTime())).toBe(false)
    }
  })
})
