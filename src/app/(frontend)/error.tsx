'use client'

import Link from 'next/link'
import { useEffect } from 'react'

import { LogoMark } from '@/components/logo-mark'
import { Shape } from '@/components/shapes'

import styles from './utility-pages.module.css'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Surface the error for monitoring; the digest links it to server logs.
    console.error(error)
  }, [error])

  return (
    <main className={styles.center}>
      <Link href="/" className={styles.homeLink} aria-label="S Cubed, home">
        <LogoMark />
      </Link>

      <div className={styles.confetti} aria-hidden="true">
        <Shape kind="circle" color="var(--gold)" size={56} className={styles.c1} />
        <Shape kind="arch" color="var(--teal)" size={64} className={styles.c4} />
      </div>

      <h1 className={styles.centerTitle}>Something went wrong.</h1>
      <p className={styles.centerCopy}>
        A hiccup on our end interrupted this page. Try again, and if it keeps happening, head back
        home.
      </p>

      <div className={styles.actions}>
        <button type="button" className="scu-pill" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/" className="scu-link">
          Back home
        </Link>
      </div>
    </main>
  )
}
