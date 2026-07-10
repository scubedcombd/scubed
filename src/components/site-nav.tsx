'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'

import { LogoMark } from './logo-mark'

interface NavItem {
  label: string
  href: string
}

interface SiteNavProps {
  items: NavItem[]
  cta?: { label: string; href: string }
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

/**
 * Renders a next/link for internal routes and hashes, and a plain anchor with
 * safe rel for external URLs (the CTA points at cal.com).
 */
function NavLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string
  className: string
  onClick: () => void
  children: ReactNode
}) {
  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

/**
 * Fixed top navigation: transparent over the hero, cream + blur once scrolled
 * past 30px. Collapses to an accessible hamburger menu on narrow viewports.
 */
export function SiteNav({ items, cta }: SiteNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <nav className={`scu-nav${scrolled ? ' scu-nav--scrolled' : ''}`}>
      <div className="scu-nav__bar container">
        <Link href="/" className="scu-nav__logo" aria-label="S Cubed, home" onClick={close}>
          <LogoMark />
        </Link>

        <button
          type="button"
          className="scu-nav__toggle"
          aria-expanded={open}
          aria-controls="scu-nav-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="scu-nav__toggle-bar" aria-hidden="true" />
          <span className="scu-nav__toggle-bar" aria-hidden="true" />
          <span className="scu-nav__toggle-bar" aria-hidden="true" />
        </button>

        <div id="scu-nav-menu" className={`scu-nav__menu${open ? ' is-open' : ''}`}>
          {items.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="scu-link scu-nav__link"
              onClick={close}
            >
              {item.label}
            </NavLink>
          ))}
          {cta && (
            <NavLink href={cta.href} className="scu-pill scu-nav__cta" onClick={close}>
              {cta.label}
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  )
}
