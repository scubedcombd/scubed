import type { Metadata } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import Link from 'next/link'

import { LogoMark } from '@/components/logo-mark'
import { Shape } from '@/components/shapes'

import '@/app/(frontend)/styles.css'
import styles from '@/app/(frontend)/utility-pages.module.css'

// The (frontend) and (payload) route groups each own their own root layout, so
// top-level unmatched URLs have no layout to render a segment not-found into.
// global-not-found renders its own document to brand those 404s app-wide.
const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-hanken',
})

export const metadata: Metadata = {
  title: 'Page not found | S Cubed Technology',
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className={hanken.variable}>
      <body>
        <main className={styles.center}>
          <Link href="/" className={styles.homeLink} aria-label="S Cubed, home">
            <LogoMark />
          </Link>

          <div className={styles.confetti} aria-hidden="true">
            <Shape kind="circle" color="var(--gold)" size={64} className={styles.c1} />
            <Shape kind="leaf" color="var(--coral)" size={80} className={styles.c2} />
            <Shape kind="diamond" color="var(--teal)" size={54} className={styles.c3} />
            <Shape kind="arch" color="var(--blue)" size={72} className={styles.c4} />
            <Shape kind="tomb" color="var(--lilac)" size={58} className={styles.c5} />
          </div>

          <p className={styles.bigCode}>404</p>
          <h1 className={styles.centerTitle}>Nothing here.</h1>
          <p className={styles.centerCopy}>
            This page wandered off, or never existed. Let&rsquo;s get you back to solid ground.
          </p>

          <div className={styles.actions}>
            <Link href="/" className="scu-pill">
              Back home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
