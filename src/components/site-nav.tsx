'use client'

import { useEffect, useState } from 'react'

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
        <a href="/" className="scu-nav__logo" aria-label="S Cubed, home" onClick={close}>
          <LogoMark />
        </a>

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
            <a
              key={item.href}
              href={item.href}
              className="scu-link scu-nav__link"
              onClick={close}
              {...(isExternal(item.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {item.label}
            </a>
          ))}
          {cta && (
            <a
              href={cta.href}
              className="scu-pill scu-nav__cta"
              onClick={close}
              {...(isExternal(cta.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {cta.label}
            </a>
          )}
        </div>
      </div>
    </nav>
  )
}
