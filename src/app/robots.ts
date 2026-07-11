import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/constants'

// Prerender to a static robots.txt (required by output: export, and this
// output is already a build-time constant). Next needs a literal here.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  // Preview/staging deploys set NEXT_PUBLIC_SITE_ENV=preview to stay out of the index.
  if (process.env.NEXT_PUBLIC_SITE_ENV === 'preview') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/thanks'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
