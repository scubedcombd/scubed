import { describe, it, beforeEach, expect, vi } from 'vitest'

const { findMock } = vi.hoisted(() => ({ findMock: vi.fn() }))

vi.mock('@/payload.config', () => ({ default: Promise.resolve({}) }))
vi.mock('payload', () => ({
  getPayload: vi.fn(async () => ({ find: findMock })),
}))

import { getClients, getWorks, getWritings, getWriting } from '@/lib/content'

describe('content helpers', () => {
  beforeEach(() => {
    findMock.mockReset()
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  describe('failure path (payload throws)', () => {
    beforeEach(() => {
      findMock.mockRejectedValue(new Error('db down'))
    })

    it('getClients returns []', async () => {
      expect(await getClients()).toEqual([])
    })

    it('getWorks returns []', async () => {
      expect(await getWorks()).toEqual([])
    })

    it('getWritings returns []', async () => {
      expect(await getWritings()).toEqual([])
    })

    it('getWriting returns null', async () => {
      expect(await getWriting('anything')).toBeNull()
    })
  })

  describe('happy path (mocked docs)', () => {
    it('getClients returns docs sorted by order', async () => {
      const docs = [{ id: 1, name: 'Yahoo!' }]
      findMock.mockResolvedValue({ docs })
      const result = await getClients()
      expect(result).toEqual(docs)
      expect(findMock).toHaveBeenCalledWith(
        expect.objectContaining({ collection: 'clients', sort: 'order' }),
      )
    })

    it('getWorks returns docs sorted by order', async () => {
      const docs = [{ id: 1, title: 'Yahoo!' }]
      findMock.mockResolvedValue({ docs })
      const result = await getWorks()
      expect(result).toEqual(docs)
      expect(findMock).toHaveBeenCalledWith(
        expect.objectContaining({ collection: 'works', sort: 'order' }),
      )
    })

    it('getWritings returns only published, sorted by newest', async () => {
      const docs = [{ id: 1, slug: 'a', _status: 'published' }]
      findMock.mockResolvedValue({ docs })
      const result = await getWritings()
      expect(result).toEqual(docs)
      expect(findMock).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: 'writings',
          sort: '-publishedDate',
          where: { _status: { equals: 'published' } },
        }),
      )
    })

    it('getWriting returns the first matching published doc', async () => {
      const doc = { id: 9, slug: 'sovereign-ai-in-practice', _status: 'published' }
      findMock.mockResolvedValue({ docs: [doc] })
      expect(await getWriting('sovereign-ai-in-practice')).toEqual(doc)
    })

    it('getWriting returns null when no doc matches', async () => {
      findMock.mockResolvedValue({ docs: [] })
      expect(await getWriting('missing')).toBeNull()
    })
  })
})
