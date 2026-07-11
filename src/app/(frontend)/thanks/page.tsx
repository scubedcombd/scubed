import type { Metadata } from 'next'

import { ThanksRedirect } from './thanks-redirect'

// Transactional interstitial: noindex, and kept out of the sitemap and robots.
export const metadata: Metadata = {
  title: 'Thanks | S Cubed Technology',
  robots: { index: false, follow: false },
}

export default function ThanksPage() {
  return <ThanksRedirect />
}
