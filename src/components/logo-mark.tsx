import type { CSSProperties } from 'react'

interface LogoMarkProps {
  /** Show the "S CUBED" wordmark next to the monogram. Defaults to true. */
  showWordmark?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * The S Cubed text mark: an 800-weight "S" with a coral superscript "3",
 * optionally followed by the "S CUBED" wordmark. The monogram is decorative;
 * the wordmark (or an sr-only label) carries the accessible name.
 */
export function LogoMark({ showWordmark = true, className, style }: LogoMarkProps) {
  return (
    <span className={['scu-logo', className].filter(Boolean).join(' ')} style={style}>
      <span aria-hidden="true" className="scu-logo__s">
        S
      </span>
      <span aria-hidden="true" className="scu-logo__cube">
        3
      </span>
      {showWordmark ? (
        <span className="scu-logo__word">S CUBED</span>
      ) : (
        <span className="sr-only">S Cubed</span>
      )}
    </span>
  )
}
