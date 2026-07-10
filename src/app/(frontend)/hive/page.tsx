import type { Metadata } from 'next'

import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { buildMetadata } from '@/lib/seo'

import { Architecture } from './_sections/architecture'
import { Capabilities } from './_sections/capabilities'
import { WAITLIST_HREF } from './_sections/ctas'
import { DeploymentModes } from './_sections/deployment-modes'
import { FinalCta } from './_sections/final-cta'
import { HiveHero } from './_sections/hive-hero'
import { Pilot } from './_sections/pilot'
import { WhySovereign } from './_sections/why-sovereign'

const NAV_ITEMS = [
  { label: 'Why sovereign', href: '#why' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Insights', href: '/insights' },
  { label: 'S Cubed', href: '/' },
]

export const metadata: Metadata = buildMetadata({
  title: 'Hive, sovereign AI platform | S Cubed Technology',
  description:
    'Hive is a sovereign AI system: assistant, coding, and knowledge work AI that runs entirely inside your own infrastructure, under your own keys.',
  path: '/hive',
  ogImage: '/og/hive.png',
})

export default function HivePage() {
  return (
    <>
      <SiteNav items={NAV_ITEMS} cta={{ label: 'Join the waitlist', href: WAITLIST_HREF }} />

      <main>
        <HiveHero />
        <WhySovereign />
        <DeploymentModes />
        <Capabilities />
        <Architecture />
        <Pilot />
        <FinalCta />
      </main>

      <SiteFooter />
    </>
  )
}
