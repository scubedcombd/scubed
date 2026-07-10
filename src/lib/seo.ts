// SEO builders. Pure functions so they are unit-testable without a request or
// Payload; the canonical host is always scubed.co (see SITE_URL).
import { createElement, type ReactElement } from 'react'
import type { Metadata } from 'next'

import { CONTACT_EMAIL, SITE_URL } from '@/lib/constants'

const SITE_NAME = 'S Cubed Technology'
const DEFAULT_OG = '/og/default.png'
const LOGO_URL = `${SITE_URL}/icon.svg`

function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString()
}

interface BuildMetadataArgs {
  title: string
  description: string
  path: string
  ogImage?: string
  type?: 'website' | 'article'
  publishedTime?: string
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  type = 'website',
  publishedTime,
}: BuildMetadataArgs): Metadata {
  const url = absoluteUrl(path)
  const images = [{ url: ogImage ?? DEFAULT_OG, width: 1200, height: 630, alt: title }]

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? { title, description, url, siteName: SITE_NAME, type: 'article', publishedTime, images }
      : { title, description, url, siteName: SITE_NAME, type: 'website', images }

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: 'customer support',
    },
  }
}

interface ArticleInput {
  title: string
  slug: string
  excerpt: string
  publishedDate: string
  tag?: string | null
}

export function articleJsonLd(w: ArticleInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: w.title,
    description: w.excerpt,
    datePublished: w.publishedDate,
    dateModified: w.publishedDate,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    mainEntityOfPage: `${SITE_URL}/writing/${w.slug}`,
    image: `${SITE_URL}${DEFAULT_OG}`,
    ...(w.tag ? { articleSection: w.tag } : {}),
  }
}

interface Crumb {
  name: string
  path: string
}

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

// Renders a JSON-LD script tag. Escapes `<` so a value cannot close the tag.
export function JsonLd({ data }: { data: object }): ReactElement {
  return createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, '\\u003c') },
  })
}
