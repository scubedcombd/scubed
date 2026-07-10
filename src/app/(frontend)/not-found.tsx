import type { Metadata } from 'next'
import Link from 'next/link'

import { LogoMark } from '@/components/logo-mark'
import { Shape } from '@/components/shapes'

import styles from './utility-pages.module.css'

export const metadata: Metadata = {
  title: 'Page not found | S Cubed Technology',
}

export default function NotFound() {
  return (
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
  )
}
