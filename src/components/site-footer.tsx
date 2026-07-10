import Link from 'next/link'

import { LogoMark } from './logo-mark'

// TODO(Task 4): source these from src/lib/constants.ts once available.
const FOOTER_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Hive', href: '/hive' },
  { label: 'Insights', href: '/insights' },
  { label: 'Privacy', href: '/privacy' },
]

/** Site-wide footer: brand mark, primary links, and copyright. */
export function SiteFooter() {
  return (
    <footer className="scu-footer">
      <div className="container scu-footer__inner">
        <div className="scu-footer__brand">
          <LogoMark />
          <span className="scu-footer__tag">S CUBED TECHNOLOGY</span>
        </div>

        <nav className="scu-footer__nav" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="scu-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <span className="scu-footer__copy">© 2026 S Cubed Technology</span>
      </div>
    </footer>
  )
}
