import { Reveal } from '@/components/reveal'
import { Shape } from '@/components/shapes'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'

// TODO(Task 4): this page is a design-system preview and gets replaced by the
// real landing page. Nav items and CTA should come from src/lib/constants.ts.
const NAV_ITEMS = [
  { label: 'Services', href: '/#services' },
  { label: 'Hive', href: '/hive' },
  { label: 'Insights', href: '/insights' },
]
const CTA = { label: 'Book a call', href: 'https://cal.com/sakibsadmanshajib/30min' }

export default function HomePage() {
  return (
    <>
      <SiteNav items={NAV_ITEMS} cta={CTA} />

      <main className="container" style={{ paddingTop: 160, paddingBottom: 96 }}>
        <Reveal>
          <p className="section-label">Design system preview</p>
        </Reveal>

        <Reveal as="h1" delay={80}>
          AI that ships.
          <br />
          Software that lasts.
        </Reveal>

        <Reveal delay={160}>
          <div
            style={{
              display: 'flex',
              gap: 24,
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              marginTop: 56,
              padding: 64,
              background: 'var(--sand)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <Shape kind="circle" color="var(--gold)" />
            <Shape kind="arch" color="var(--teal)" />
            <Shape kind="rsq" color="var(--blue)" />
            <Shape kind="tomb" color="var(--maroon)" />
            <Shape kind="diamond" color="var(--lilac)" />
            <Shape kind="leaf" color="var(--coral)" />
          </div>
        </Reveal>
      </main>

      <SiteFooter />
    </>
  )
}
