import { WAITLIST_HREF } from './ctas'

const HEX_CLIP = 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)'

const HERO_SHAPES = [
  {
    color: 'var(--gold)',
    width: 58,
    height: 66,
    place: { left: '7%', top: '18%' },
    duration: '9s',
  },
  {
    color: 'var(--teal)',
    width: 46,
    height: 52,
    place: { right: '8%', top: '22%' },
    duration: '11s',
  },
  {
    color: 'var(--coral)',
    width: 38,
    height: 44,
    place: { left: '12%', bottom: '18%' },
    duration: '10s',
  },
  {
    color: 'var(--blue)',
    width: 52,
    height: 60,
    place: { right: '11%', bottom: '22%' },
    duration: '8s',
  },
]

// Bobbing keyframe scoped to this page; reduced-motion users get a still frame.
const heroCss = `
@keyframes hive-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.hive-hex{animation:hive-bob 10s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){.hive-hex{animation:none}}
`

export function HiveHero() {
  return (
    <header id="top" style={{ padding: '78px 16px 16px' }}>
      <style>{heroCss}</style>
      <div
        style={{
          position: 'relative',
          borderRadius: 30,
          overflow: 'hidden',
          minHeight: 640,
          background: 'var(--charcoal)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(120% 120% at 50% 30%, #3a3a34 0%, #2b2b28 56%, #201f1c 100%)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-12%',
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              WebkitMaskImage: 'radial-gradient(circle at 50% 40%, #000, transparent 74%)',
              maskImage: 'radial-gradient(circle at 50% 40%, #000, transparent 74%)',
            }}
          />
          {HERO_SHAPES.map((shape) => (
            <span
              key={shape.color}
              className="hive-hex"
              style={{
                position: 'absolute',
                ...shape.place,
                width: shape.width,
                height: shape.height,
                background: shape.color,
                clipPath: HEX_CLIP,
                animationDuration: shape.duration,
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '80px 24px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              background: 'rgba(217,165,59,.16)',
              border: '1px solid rgba(217,165,59,.45)',
              borderRadius: 100,
              padding: '8px 18px',
            }}
          >
            <span
              style={{
                fontSize: 13,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                fontWeight: 700,
                color: '#e8c476',
              }}
            >
              hive.scubed.co · early access
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(40px, 6.4vw, 92px)',
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
              color: 'var(--surface-raised)',
              maxWidth: '16ch',
              marginTop: 26,
            }}
          >
            AI under your own keys.
          </h1>

          <p
            style={{
              marginTop: 24,
              fontSize: 'clamp(16px, 1.6vw, 20px)',
              lineHeight: 1.55,
              color: 'rgba(248,244,236,.88)',
              maxWidth: '56ch',
            }}
          >
            Hive is a sovereign AI system: assistant, coding, and knowledge work AI that can run
            entirely inside your own infrastructure. Your data never leaves your walls, and your
            access never depends on a foreign vendor&rsquo;s policy.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 14,
              marginTop: 38,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <a
              href={WAITLIST_HREF}
              className="scu-pill"
              style={{ fontSize: 16, padding: '15px 30px' }}
            >
              Join the waitlist <span aria-hidden="true">→</span>
            </a>
            <a
              href="#modes"
              className="scu-pill"
              style={{
                background: 'rgba(248,244,236,.12)',
                color: 'var(--surface-raised)',
                fontSize: 16,
                padding: '15px 30px',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
              }}
            >
              Hive Enterprise
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
