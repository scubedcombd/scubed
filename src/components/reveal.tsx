'use client'

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Element/tag to render. Defaults to a div. */
  as?: ElementType
  /** Transition delay in ms, for staggering sibling reveals. */
  delay?: number
  className?: string
}

/**
 * Reveals its children once they scroll into view: adds the "in" class on first
 * intersection (threshold 0.12), then stops observing. A 2600ms timer guarantees
 * content shows even if the observer never fires. Reduced-motion is handled in CSS.
 */
export function Reveal({ children, as: Tag = 'div', delay, className }: RevealProps) {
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

  const style: CSSProperties | undefined =
    delay !== undefined ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Tag ref={ref} className={['reveal', className].filter(Boolean).join(' ')} style={style}>
      {children}
    </Tag>
  )
}
