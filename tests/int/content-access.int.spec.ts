// @vitest-environment node
import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, afterAll, expect } from 'vitest'

let payload: Payload
const slug = 'zz-access-control-probe'

// Proves the Writings read-access rule through the Local API: a draft must be
// invisible to unauthenticated (overrideAccess: false) reads. This is the test
// that fails against a `read: () => true` access rule.
describe('writings draft access control', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
    await payload
      .delete({ collection: 'writings', where: { slug: { equals: slug } } })
      .catch(() => {})
    await payload.create({
      collection: 'writings',
      draft: true,
      data: {
        title: 'Access control probe',
        slug,
        excerpt: 'probe',
        publishedDate: '2026-01-01',
        _status: 'draft',
      },
    })
  })

  afterAll(async () => {
    await payload
      .delete({ collection: 'writings', where: { slug: { equals: slug } } })
      .catch(() => {})
  })

  it('hides the draft from unauthenticated reads', async () => {
    const asPublic = await payload.find({
      collection: 'writings',
      overrideAccess: false,
      where: { slug: { equals: slug } },
    })
    expect(asPublic.docs).toHaveLength(0)
  })

  it('exposes the draft to privileged reads', async () => {
    const asPrivileged = await payload.find({
      collection: 'writings',
      overrideAccess: true,
      where: { slug: { equals: slug } },
    })
    expect(asPrivileged.docs).toHaveLength(1)
  })
})
