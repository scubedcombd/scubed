'use client'

import { useEffect, useRef } from 'react'

import { BOOKING_URL } from '@/lib/constants'
import { parseThanksFragment } from '@/lib/contact'

const REDIRECT_MS = 1500

// Reads the prefill the contact route put in the URL fragment, builds the
// Cal.com booking URL from it, and forwards there. The prefill never reaches the
// server: it lives only in location.hash on this page. The fallback link starts
// at the plain booking URL (matching SSR) and is upgraded to the prefilled URL
// on mount via a ref, so there is no hydration mismatch and no state churn.
export function ThanksRedirect() {
  const linkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const target = parseThanksFragment(window.location.hash)
    if (linkRef.current) linkRef.current.href = target
    const timer = setTimeout(() => window.location.replace(target), REDIRECT_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        textAlign: 'center',
        background: 'var(--cream)',
        color: 'var(--charcoal)',
      }}
    >
      <div style={{ maxWidth: 520 }}>
        <h1
          style={{
            fontSize: 'clamp(30px, 4.4vw, 52px)',
            lineHeight: 1.05,
            letterSpacing: '-0.035em',
          }}
        >
          Thanks.
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, marginTop: 16, color: 'var(--ink-soft)' }}>
          Taking you to the booking page&hellip;
        </p>
        <a
          ref={linkRef}
          className="scu-pill"
          href={BOOKING_URL}
          style={{ fontSize: 16, padding: '14px 28px', marginTop: 28, justifyContent: 'center' }}
        >
          Pick your time <span aria-hidden="true">&rarr;</span>
        </a>
        <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 16 }}>
          30 minutes with the founder
        </p>
      </div>
    </main>
  )
}
