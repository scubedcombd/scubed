// Scoped hero motion: a slow-spinning dashed ring and gently bobbing brand
// shapes. Reduced-motion users get a still frame.
const heroCss = `
@keyframes scu-hero-spin{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes scu-hero-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.scu-hero-ring{animation:scu-hero-spin 44s linear infinite}
.scu-hero-bob{animation:scu-hero-bob 9s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){.scu-hero-ring,.scu-hero-bob{animation:none}}
`

interface HeroShape {
  place: { left?: string; right?: string; top?: string; bottom?: string }
  width: number
  height: number
  radius: string | number
  background: string
  duration: string
}

const HERO_SHAPES: HeroShape[] = [
  {
    place: { left: '6%', top: '14%' },
    width: 64,
    height: 64,
    radius: '50%',
    background: 'var(--coral)',
    duration: '8s',
  },
  {
    place: { right: '7%', top: '16%' },
    width: 72,
    height: 38,
    radius: '72px 72px 0 0',
    background: 'var(--teal)',
    duration: '10s',
  },
  {
    place: { left: '9%', bottom: '14%' },
    width: 54,
    height: 54,
    radius: 14,
    background: 'var(--gold)',
    duration: '9s',
  },
  {
    place: { right: '9%', bottom: '16%' },
    width: 58,
    height: 58,
    radius: 16,
    background: 'var(--blue)',
    duration: '11s',
  },
]

export function Hero() {
  return (
    <header id="top" style={{ padding: '78px 16px 16px' }}>
      <style>{heroCss}</style>
      <div
        style={{
          position: 'relative',
          borderRadius: 30,
          overflow: 'hidden',
          height: 'calc(100vh - 94px)',
          minHeight: 560,
          background: 'var(--charcoal)',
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
          <div
            className="scu-hero-ring"
            style={{
              position: 'absolute',
              left: '50%',
              top: '52%',
              width: 620,
              height: 620,
              transform: 'translate(-50%, -50%)',
              border: '1.5px dashed rgba(232,112,58,.35)',
              borderRadius: '50%',
            }}
          />
          {HERO_SHAPES.map((shape) => (
            <span
              key={shape.background + JSON.stringify(shape.place)}
              className="scu-hero-bob"
              style={{
                position: 'absolute',
                ...shape.place,
                width: shape.width,
                height: shape.height,
                borderRadius: shape.radius,
                background: shape.background,
                animationDuration: shape.duration,
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 24px',
          }}
        >
          <h1
            style={{
              fontSize: 'clamp(38px, 6vw, 88px)',
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
              color: 'var(--surface-raised)',
              maxWidth: '17ch',
            }}
          >
            AI that ships. Software that lasts.
          </h1>
          <p
            style={{
              marginTop: 24,
              fontSize: 'clamp(16px, 1.6vw, 20px)',
              lineHeight: 1.55,
              color: 'rgba(248,244,236,.88)',
              maxWidth: '52ch',
            }}
          >
            S Cubed is an AI and software practice operating from Canada and Bangladesh. Strategy,
            machine learning, and full-stack engineering from one senior team.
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
            <a href="#review" className="scu-pill" style={{ fontSize: 16, padding: '15px 30px' }}>
              Start with an AI Review <span aria-hidden="true">→</span>
            </a>
            <a
              href="#services"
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
              What we do
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
