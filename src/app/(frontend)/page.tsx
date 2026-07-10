import type { Metadata } from 'next'

import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { JsonLd, buildMetadata, orgJsonLd } from '@/lib/seo'

import { AiReview } from './_sections/ai-review'
import { Clients } from './_sections/clients'
import { Company } from './_sections/company'
import { Contact } from './_sections/contact'
import { Hero } from './_sections/hero'
import { Industries } from './_sections/industries'
import { Services } from './_sections/services'

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Clients', href: '#clients' },
  { label: 'Company', href: '#company' },
  { label: 'Hive', href: '/hive' },
  { label: 'Insights', href: '/insights' },
]

const NAV_CTA = { label: 'Request a review', href: '#contact' }

export const metadata: Metadata = buildMetadata({
  title: 'S Cubed Technology, AI and software consultancy',
  description:
    'S Cubed is an AI and software practice operating from Canada and Bangladesh. Strategy, machine learning, and full-stack engineering from one senior team.',
  path: '/',
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={orgJsonLd()} />
      <SiteNav items={NAV_ITEMS} cta={NAV_CTA} />

      <main>
        <Hero />
        <Clients />
        <Services />
        <AiReview />
        <Industries />
        <Company />
        <Contact />
      </main>

      <SiteFooter />
    </>
  )
}
