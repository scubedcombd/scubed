import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/constants'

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
