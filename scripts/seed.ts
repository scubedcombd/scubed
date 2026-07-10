// Idempotent content seed. Run with: pnpm seed
// Uses the Payload Local API against local miniflare D1 bindings (getPlatformProxy).
// Safe to re-run: existing docs (matched by an application-level find on
// name/title/slug) are skipped, not duplicated.
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../src/payload.config'
import type { Writing } from '../src/payload-types'

type WritingBody = NonNullable<Writing['body']>

function paragraph(text: string) {
  return {
    type: 'paragraph',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    textFormat: 0,
    textStyle: '',
    children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
  }
}

function richText(paragraphs: string[]): WritingBody {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: paragraphs.map(paragraph),
    },
  } as unknown as WritingBody
}

const clients = [
  { name: 'Yahoo!', place: 'Japan', order: 0 },
  { name: 'Rakuten', place: 'Japan', order: 1 },
  { name: 'BYLC', place: 'Bangladesh', order: 2 },
  { name: 'Zolo', place: 'Bangladesh', order: 3 },
  { name: 'IDC', place: 'India', order: 4 },
]

const works = [
  { title: 'Yahoo!', description: 'E-commerce · Japan', tags: ['E-commerce', 'Japan'], order: 0 },
  { title: 'Rakuten', description: 'E-commerce · Japan', tags: ['E-commerce', 'Japan'], order: 1 },
  {
    title: 'BYLC',
    description: 'Leadership development · Bangladesh',
    tags: ['Leadership development', 'Bangladesh'],
    order: 2,
  },
  {
    title: 'Zolo',
    description: 'Technology · Bangladesh',
    tags: ['Technology', 'Bangladesh'],
    order: 3,
  },
]

const writings = [
  {
    title: 'Why every engagement starts with a review',
    slug: 'why-every-engagement-starts-with-a-review',
    excerpt:
      'The two weeks that save six months: how a fixed-scope audit kills bad AI projects before they get funded.',
    tag: 'The AI Review',
    publishedDate: '2026-06-18',
    published: true,
    body: [
      'Most AI projects fail long before a single model is trained. They fail in the gap between what a team hopes AI will do and what the data, systems, and workflows can actually support. By the time that gap surfaces in a stalled pilot, months of budget are already gone. A short, fixed-scope review closes the gap early, while it is still cheap to change course.',
      'We spend two weeks inside your data, your systems, and the way your people actually work, under NDA from the first call. We map where value is real and where it is wishful, which opportunities are ready to build, which need groundwork first, and which should be skipped entirely. The output is not a deck of possibilities. It is a prioritized plan with honest costs and effort against each item.',
      'The point of the review is permission to say no. A fixed scope forces the hard questions up front: what does success look like, what data proves it, and what happens when the model is wrong. Projects that cannot answer those questions do not get funded, and that is the review working exactly as intended. Killing a weak project in week two is a win, not a failure.',
      'Teams that start here move faster later. They fund the work that pays off, they scope it against reality, and they stop pouring money into pilots that were never going to ship. Six months of drift, avoided by two weeks of discipline. That is why every engagement starts with a review.',
    ],
  },
  {
    title: 'Sovereign AI, in practice',
    slug: 'sovereign-ai-in-practice',
    excerpt:
      'What it actually takes to run serious AI inside your own walls, and what Hive is doing about it.',
    tag: 'Hive',
    publishedDate: '2026-05-27',
    published: true,
    body: [
      'Sovereign AI is easy to say and hard to run. The promise is simple: your models, your data, your jurisdiction, with nothing leaving your walls. The reality is a stack of decisions about infrastructure, governance, and model choice that most vendors would rather you never examine, because their business depends on your data flowing to them.',
      'Running AI on your own terms means the compute sits where you control it, on your servers or your private cloud, air-gappable when the work demands it. It means every access is logged and auditable, so you can prove who touched what and when. And it means you are never locked to one provider, because the field moves too fast to bet the business on a single vendor roadmap.',
      'This is what Hive is built for. It runs inside your environment, keeps your data in your jurisdiction, and lets you swap open or licensed models as they improve without re-architecting everything around them. The goal is not to reinvent your infrastructure. It is to give you serious AI capability that answers to you, not to a third party terms of service.',
      'Sovereignty is not a slogan here, it is an operating constraint. When you work in a sensitive industry, control over your data is the product. We build for that first, and everything else follows from it.',
    ],
  },
  {
    title: 'Shipping ML under NDA',
    slug: 'shipping-ml-under-nda',
    excerpt:
      "How we prove our work when we can't show our work. Notes on trust in sensitive industries.",
    tag: 'IN PROGRESS',
    publishedDate: '2026-07-02',
    published: false,
    body: [
      'Much of our best work lives under NDA, which raises an honest question: how do you trust a partner who cannot show you what they have shipped? This piece is in progress. It will cover how we build trust through references, carefully redacted case detail, and the discipline of the review process itself.',
    ],
  },
]

async function seed() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('seed is dev-only')
  }
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const counts = {
    clients: { created: 0, skipped: 0 },
    works: { created: 0, skipped: 0 },
    writings: { created: 0, skipped: 0, published: 0, draft: 0 },
  }

  for (const client of clients) {
    const existing = await payload.find({
      collection: 'clients',
      where: { name: { equals: client.name } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      counts.clients.skipped++
      continue
    }
    await payload.create({ collection: 'clients', data: client })
    counts.clients.created++
  }

  for (const work of works) {
    const existing = await payload.find({
      collection: 'works',
      where: { title: { equals: work.title } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      counts.works.skipped++
      continue
    }
    const { tags, ...rest } = work
    await payload.create({
      collection: 'works',
      data: { ...rest, tags: tags.map((tag) => ({ tag })) },
    })
    counts.works.created++
  }

  for (const writing of writings) {
    if (writing.published) counts.writings.published++
    else counts.writings.draft++

    const { body, published, ...rest } = writing
    const status = published ? 'published' : 'draft'

    const existing = await payload.find({
      collection: 'writings',
      where: { slug: { equals: writing.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      await payload.update({
        collection: 'writings',
        id: existing.docs[0].id,
        draft: !published,
        data: { _status: status },
      })
      counts.writings.skipped++
      continue
    }
    await payload.create({
      collection: 'writings',
      draft: !published,
      data: { ...rest, body: richText(body), _status: status },
    })
    counts.writings.created++
  }

  console.log('Seed complete:', JSON.stringify(counts, null, 2))
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Seed failed:', error)
    process.exit(1)
  })
