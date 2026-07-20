import { Hanken_Grotesk } from 'next/font/google'
import Script from 'next/script'
import React from 'react'

import { SITE_URL } from '@/lib/constants'

import './styles.css'

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-hanken',
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'S Cubed Technology',
  description:
    'AI strategy, machine learning, and full-stack software, delivered as one practice from Canada and Bangladesh.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={hanken.variable}>
      <body>
        {children}
        {/* Cloudflare Web Analytics (cookieless, no PII). Token is a public client-side value. */}
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          data-cf-beacon='{"token": "92d9732a3fed4849a8169b66411385c6"}'
        />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1DC1YH9VDM"
          strategy="afterInteractive"
        />
        <Script id="ga-gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-1DC1YH9VDM');`}
        </Script>
      </body>
    </html>
  )
}
