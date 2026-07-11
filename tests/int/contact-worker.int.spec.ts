// @vitest-environment node
// Behavioural parity with the Next /api/contact route (contact.int.spec.ts), for
// the standalone Worker that replaces it in the free static deployment. The
// Worker reads its Turnstile secret from the env binding instead of process.env,
// so these tests pass env in and stub fetch for the siteverify call.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import worker from '../../workers/contact'

const validData: Record<string, string> = {
  name: '  Ada Lovelace  ',
  email: 'ada@example.com',
  company: 'Analytical Engines',
  timeline: 'ASAP',
  message: '  We want to automate reports.  ',
  website: '',
}

const ENV = { TURNSTILE_SECRET_KEY: 'test-secret' }

function formRequest(fields: Record<string, string>): Request {
  const body = new URLSearchParams(fields)
  return new Request('http://scubed.co/api/contact', { method: 'POST', body })
}

describe('contact Worker fetch', () => {
  let fetchMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const u = String(input)
      if (u.includes('siteverify')) {
        return new Response(JSON.stringify({ success: true }), { status: 200 })
      }
      return new Response('{}', { status: 200 })
    })
    vi.stubGlobal('fetch', fetchMock)
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('non-POST method → 405', async () => {
    const res = await worker.fetch(new Request('http://scubed.co/api/contact'), ENV)
    expect(res.status).toBe(405)
  })

  it('honeypot filled → 303 to plain /thanks, no prefill fragment', async () => {
    const res = await worker.fetch(
      formRequest({ ...validData, website: 'http://spam', 'cf-turnstile-response': 'tok' }),
      ENV,
    )
    expect(res.status).toBe(303)
    expect(res.headers.get('Location')).toBe('/thanks')
  })

  it('invalid input → 422', async () => {
    const res = await worker.fetch(
      formRequest({ ...validData, email: 'bad', 'cf-turnstile-response': 'tok' }),
      ENV,
    )
    expect(res.status).toBe(422)
  })

  it('missing turnstile token → 403', async () => {
    const res = await worker.fetch(formRequest({ ...validData }), ENV)
    expect(res.status).toBe(403)
  })

  it('turnstile verification failure → 403', async () => {
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const u = String(input)
      if (u.includes('siteverify')) {
        return new Response(JSON.stringify({ success: false }), { status: 200 })
      }
      return new Response('{}', { status: 200 })
    })
    const res = await worker.fetch(
      formRequest({ ...validData, 'cf-turnstile-response': 'tok' }),
      ENV,
    )
    expect(res.status).toBe(403)
  })

  it('missing TURNSTILE_SECRET_KEY binding fails closed → 403', async () => {
    const res = await worker.fetch(
      formRequest({ ...validData, 'cf-turnstile-response': 'tok' }),
      {},
    )
    expect(res.status).toBe(403)
    expect(console.error).toHaveBeenCalled()
  })

  it('valid + turnstile ok → 303 to relative /thanks with the prefill fragment', async () => {
    const res = await worker.fetch(
      formRequest({ ...validData, 'cf-turnstile-response': 'tok' }),
      ENV,
    )
    expect(res.status).toBe(303)
    const location = res.headers.get('Location') ?? ''
    // Relative so scubed.co / scubed.com.bd host is preserved through the redirect.
    expect(location.startsWith('/thanks#')).toBe(true)

    const params = new URLSearchParams(location.split('#')[1])
    expect(params.get('name')).toBe('Ada Lovelace')
    expect(params.get('email')).toBe('ada@example.com')
    expect(params.get('notes')).toContain('We want to automate reports.')
  })

  it('oversized body → 413 before parsing', async () => {
    const bigReq = {
      method: 'POST',
      headers: { get: (h: string) => (h === 'content-length' ? '40000' : null) },
    } as unknown as Request
    const res = await worker.fetch(bigReq, ENV)
    expect(res.status).toBe(413)
  })
})
