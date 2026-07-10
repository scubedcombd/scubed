import type { Metadata } from 'next'

import { Reveal } from '@/components/reveal'
import { Shape } from '@/components/shapes'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { BOOKING_URL, CONTACT_EMAIL } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'

import styles from '../utility-pages.module.css'

const NAV_ITEMS = [
  { label: 'Services', href: '/#services' },
  { label: 'Hive', href: '/hive' },
  { label: 'Insights', href: '/insights' },
]
const CTA = { label: 'Book a call', href: BOOKING_URL }

const LAST_UPDATED = '10 July 2026'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | S Cubed Technology',
  description:
    'How S Cubed Technology handles the information you share through this site, in plain language.',
  path: '/privacy',
})

const mailto = `mailto:${CONTACT_EMAIL}`

export default function PrivacyPage() {
  return (
    <>
      <SiteNav items={NAV_ITEMS} cta={CTA} />

      <main className={`container ${styles.page}`}>
        <header className={styles.header}>
          <div className={styles.headerShapes} aria-hidden="true">
            <Shape kind="arch" color="var(--teal)" size={64} />
            <Shape kind="circle" color="var(--gold)" size={48} />
          </div>
          <Reveal>
            <p className="section-label">Privacy</p>
          </Reveal>
          <Reveal as="h1" delay={80}>
            Privacy policy
          </Reveal>
          <Reveal delay={140}>
            <p className={styles.updated}>Last updated {LAST_UPDATED}</p>
          </Reveal>
        </header>

        <div className={styles.prose}>
          <Reveal>
            <p className={styles.lead}>
              This site is a marketing site for our consulting practice. We keep data collection to
              the minimum needed to answer your questions and book a call. This page explains what
              we collect, why, and the choices you have. It is written to align with Canada&rsquo;s
              Personal Information Protection and Electronic Documents Act (PIPEDA).
            </p>
          </Reveal>

          <section className={styles.section}>
            <h2>Who we are</h2>
            <p>
              S Cubed Technology is a software and AI consultancy operating from Canada and
              Bangladesh. For anything in this policy, or any question about your information, reach
              us at <a href={mailto}>{CONTACT_EMAIL}</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2>What we collect</h2>
            <p>
              When you submit our contact form, we collect the details you choose to enter: your
              name, email address, company, project timeline, and message. That submission is sent
              to us by email through Resend, our email delivery provider, so we can read and reply
              to it.
            </p>
            <p>
              When you book a call, scheduling is handled by Cal.com. The information you provide to
              book (such as your name, email, and chosen time) is processed by Cal.com under its own
              privacy policy, not ours.
            </p>
            <p>
              We do not ask for sensitive personal information, and we ask that you not include any
              in your message.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Why we collect it</h2>
            <p>We use the information you send for two purposes only:</p>
            <ul>
              <li>To respond to your inquiry and continue the conversation you started.</li>
              <li>To schedule and hold the call you requested.</li>
            </ul>
            <p>
              We do not use it to build advertising profiles, and we do not add you to marketing
              lists without you asking.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Analytics</h2>
            <p>
              We measure traffic with Cloudflare Web Analytics. It is cookieless and does not track
              you across sites or build a profile of you. It gives us aggregate counts such as page
              views and referrers, with no personal identifiers.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Sharing and selling</h2>
            <p>
              We do not sell your information, and we do not share it for anyone else&rsquo;s
              marketing. The only third parties involved are the service providers named above
              (Resend for email delivery, Cal.com for scheduling, Cloudflare for hosting and
              analytics), and only to the extent needed to run this site and reply to you.
            </p>
          </section>

          <section className={styles.section}>
            <h2>How long we keep it</h2>
            <p>
              Inquiry emails are kept as ordinary business correspondence for as long as they are
              useful to the working relationship or as required for our records. You can ask us to
              delete your correspondence at any time.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Your rights</h2>
            <p>
              You can ask to see the personal information we hold about you, correct it, or have it
              deleted. Send your request to <a href={mailto}>{CONTACT_EMAIL}</a> and we will respond
              within a reasonable time. If you are not satisfied with how we handle a request, you
              may contact the Office of the Privacy Commissioner of Canada.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Security</h2>
            <p>
              We rely on reputable providers that encrypt data in transit and apply their own
              safeguards. No method of transmission over the internet is perfectly secure, so please
              avoid sending confidential details through the contact form.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Changes to this policy</h2>
            <p>
              We may update this policy as our practice or tools change. When we do, we will revise
              the date at the top of this page. Questions are always welcome at{' '}
              <a href={mailto}>{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
