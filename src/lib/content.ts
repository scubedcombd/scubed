// Server-only content helpers. Each wraps a Payload query so a data-layer
// failure degrades to an empty result instead of crashing a page render.
import { getPayload } from 'payload'

import config from '@/payload.config'
import type { Client, Work, Writing } from '@/payload-types'

export type { Client, Work, Writing }

async function getClient() {
  const payloadConfig = await config
  return getPayload({ config: payloadConfig })
}

export async function getClients(): Promise<Client[]> {
  try {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'clients',
      sort: 'order',
      limit: 100,
    })
    return docs
  } catch (error) {
    console.error('getClients failed', error)
    return []
  }
}

export async function getWorks(): Promise<Work[]> {
  try {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'works',
      sort: 'order',
      limit: 100,
    })
    return docs
  } catch (error) {
    console.error('getWorks failed', error)
    return []
  }
}

export async function getWritings(): Promise<Writing[]> {
  try {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'writings',
      where: { _status: { equals: 'published' } },
      sort: '-publishedDate',
      limit: 100,
    })
    return docs
  } catch (error) {
    console.error('getWritings failed', error)
    return []
  }
}

export async function getWriting(slug: string): Promise<Writing | null> {
  try {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'writings',
      where: {
        and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }],
      },
      limit: 1,
    })
    return docs[0] ?? null
  } catch (error) {
    console.error('getWriting failed', error)
    return null
  }
}
