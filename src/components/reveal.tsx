'use client'

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Element/tag to render. Defaults to a div. */
  as?: ElementType
  /** Transition delay in ms, for staggering sibling reveals. */
  delay?: number
  className?: string
  style?: CSSProperties
}

/**
 * Reveals its children once they scroll into view: adds the "in" class on first
 * intersection (threshold 0.12), then stops observing. A 2600ms timer guarantees
 * content shows even if the observer never fires. Reduced-motion is handled in CSS.
 */
export function Reveal({ children, as: Tag = 'div', delay, className, style }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)

    const fallback = setTimeout(() => el.classList.add('in'), 2600)

    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])

  const mergedStyle: CSSProperties | undefined =
    delay !== undefined ? { ...style, transitionDelay: `${delay}ms` } : style

  return (
    <Tag ref={ref} className={['reveal', className].filter(Boolean).join(' ')} style={mergedStyle}>
      {children}
    </Tag>
  )
}
