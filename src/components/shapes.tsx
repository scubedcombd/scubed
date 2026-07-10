import type { CSSProperties } from 'react'

export type ShapeKind = 'circle' | 'arch' | 'rsq' | 'tomb' | 'diamond' | 'leaf'

interface ShapeProps {
  kind: ShapeKind
  color: string
  /** Edge length in px. Defaults to 110. */
  size?: number
  className?: string
  style?: CSSProperties
}

function geometry(kind: ShapeKind, size: number): CSSProperties {
  switch (kind) {
    case 'circle':
      return { borderRadius: '50%' }
    case 'arch':
      return { borderRadius: `${size}px ${size}px 0 0` }
    case 'rsq':
      return { borderRadius: 24 }
    case 'tomb':
      return { borderRadius: `${size}px ${size}px 24px 24px` }
    case 'diamond':
      return { transform: 'rotate(45deg)' }
    case 'leaf':
      return { borderRadius: '50% 50% 50% 0' }
  }
}

/** A single decorative brand shape. Purely visual, hidden from assistive tech. */
export function Shape({ kind, color, size = 110, className, style }: ShapeProps) {
  return (
    <span
      aria-hidden="true"
      className={['scu-shape', className].filter(Boolean).join(' ')}
      style={{
        width: size,
        height: size,
        background: color,
        ...geometry(kind, size),
        ...style,
      }}
    />
  )
}
