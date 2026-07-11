import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/constants'
import { getWritings } from '@/lib/content'

// Prerender to a static sitemap.xml (required by output: export). The sitemap
// is regenerated on every build/deploy, which is when content ships. Next needs
// a literal here.
export const dynamic = 'force-static'

// Public pages only. The Payload /admin and /api surfaces are excluded on purpose.
const STATIC_PATHS = ['/', '/hive', '/insights', '/privacy']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const writings = await getWritings()
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: now,
  }))

  const writingRoutes: MetadataRoute.Sitemap = writings.map((writing) => ({
    url: `${SITE_URL}/writing/${writing.slug}`,
    lastModified: new Date(writing.publishedDate),
  }))

  return [...staticRoutes, ...writingRoutes]
}
