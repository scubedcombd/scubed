// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import { validateContact, buildThanksRedirect, parseThanksFragment } from '@/lib/contact'
import { POST } from '@/app/api/contact/route'
import { BOOKING_URL } from '@/lib/constants'

const validData: Record<string, string> = {
  name: '  Ada Lovelace  ',
  email: 'ada@example.com',
  company: 'Analytical Engines',
  timeline: 'ASAP',
  message: '  We want to automate reports.  ',
  website: '',
}

function formRequest(fields: Record<string, string>): Request {
  const body = new URLSearchParams(fields)
  return new Request('http://localhost/api/contact', { method: 'POST', body })
}

describe('validateContact', () => {
  it('trims and returns fields on valid input', () => {
    const r = validateContact({ ...validData })
    expect(r.ok).toBe(true)
    if (r.ok) {
      expect(r.fields.name).toBe('Ada Lovelace')
      expect(r.fields.message).toBe('We want to automate reports.')
      expect(r.fields.company).toBe('Analytical Engines')
      expect(r.fields.timeline).toBe('ASAP')
    }
  })

  it('rejects missing email', () => {
    expect(validateContact({ ...validData, email: '' }).ok).toBe(false)
  })

  it('rejects malformed email', () => {
    expect(validateContact({ ...validData, email: 'not-an-email' }).ok).toBe(false)
  })

  it('rejects missing name', () => {
    expect(validateContact({ ...validData, name: '   ' }).ok).toBe(false)
  })

  it('rejects missing message', () => {
    expect(validateContact({ ...validData, message: '' }).ok).toBe(false)
  })

  it('flags a filled honeypot as spam', () => {
    const r = validateContact({ ...validData, website: 'http://spam.example' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toBe('spam')
  })

  it('rejects a non-whitelisted timeline', () => {
    expect(validateContact({ ...validData, timeline: 'Whenever' }).ok).toBe(false)
  })

  it('accepts an empty timeline', () => {
    expect(validateContact({ ...validData, timeline: '' }).ok).toBe(true)
  })

  it('rejects an over-long message', () => {
    expect(validateContact({ ...validData, message: 'x'.repeat(5001) }).ok).toBe(false)
  })

  it('flattens control chars (CRLF header injection) in name', () => {
    const r = validateContact({ ...validData, name: 'Ada\r\nBcc: evil@example.com' })
    expect(r.ok).toBe(true)
    if (r.ok) {
      expect(r.fields.name).not.toMatch(/[\r\n]/)
      expect(r.fields.name).toContain('Bcc')
    }
  })

  it('keeps newlines in message but strips carriage returns', () => {
    const r = validateContact({ ...validData, message: 'Line1\r\nLine2' })
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.fields.message).toBe('Line1\nLine2')
  })
})

describe('buildThanksRedirect', () => {
  it('encodes the prefill into the /thanks url fragment', () => {
    const url = buildThanksRedirect({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      company: 'Analytical Engines',
      timeline: 'ASAP',
      message: 'Automate reports',
    })
    expect(url.startsWith('/thanks#')).toBe(true)
    // No raw newline reaches the Location header; the fragment is url-encoded.
    expect(url).not.toMatch(/[\r\n]/)

    const params = new URLSearchParams(url.split('#')[1])
    expect(params.get('name')).toBe('Ada Lovelace')
    expect(params.get('email')).toBe('ada@example.com')
    expect(params.get('notes')).toBe(
      'Company: Analytical Engines\nTimeline: ASAP\n\nAutomate reports',
    )
  })

  it('omits empty company and timeline from notes', () => {
    const url = buildThanksRedirect({
      name: 'Bob',
      email: 'bob@example.com',
      company: '',
      timeline: '',
      message: 'Just a note',
    })
    expect(new URLSearchParams(url.split('#')[1]).get('notes')).toBe('Just a note')
  })
})

describe('parseThanksFragment', () => {
  it('round-trips buildThanksRedirect onto the cal.com prefill url', () => {
    const fields = {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      company: 'Analytical Engines',
      timeline: 'ASAP',
      message: 'Automate reports',
    }
    const hash = buildThanksRedirect(fields).split('#')[1]
    const url = new URL(parseThanksFragment(`#${hash}`))
    expect(`${url.origin}${url.pathname}`).toBe(BOOKING_URL)
    expect(url.searchParams.get('name')).toBe('Ada Lovelace')
    expect(url.searchParams.get('email')).toBe('ada@example.com')
    expect(url.searchParams.get('notes')).toBe(
      'Company: Analytical Engines\nTimeline: ASAP\n\nAutomate reports',
    )
  })

  it('falls back to the plain booking url for an empty fragment', () => {
    expect(parseThanksFragment('')).toBe(BOOKING_URL)
    expect(parseThanksFragment('#')).toBe(BOOKING_URL)
  })
})

describe('POST /api/contact', () => {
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
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('honeypot filled → 303 to plain /thanks, no prefill fragment', async () => {
    const res = await POST(
      formRequest({ ...validData, website: 'http://spam', 'cf-turnstile-response': 'tok' }),
    )
    expect(res.status).toBe(303)
    expect(res.headers.get('Location')).toBe('/thanks')
  })

  it('invalid input → 422', async () => {
    const res = await POST(
      formRequest({ ...validData, email: 'bad', 'cf-turnstile-response': 'tok' }),
    )
    expect(res.status).toBe(422)
  })

  it('missing turnstile token → 403', async () => {
    const res = await POST(formRequest({ ...validData }))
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
    const res = await POST(formRequest({ ...validData, 'cf-turnstile-response': 'tok' }))
    expect(res.status).toBe(403)
  })

  it('valid + turnstile ok → 303 to /thanks with the prefill fragment', async () => {
    const res = await POST(formRequest({ ...validData, 'cf-turnstile-response': 'tok' }))
    expect(res.status).toBe(303)
    const location = res.headers.get('Location') ?? ''
    expect(location.startsWith('/thanks#')).toBe(true)

    const params = new URLSearchParams(location.split('#')[1])
    expect(params.get('name')).toBe('Ada Lovelace')
    expect(params.get('email')).toBe('ada@example.com')
    expect(params.get('notes')).toContain('We want to automate reports.')
  })

  it('production with no TURNSTILE_SECRET_KEY fails closed → 403', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('TURNSTILE_SECRET_KEY', '')
    const res = await POST(formRequest({ ...validData, 'cf-turnstile-response': 'tok' }))
    expect(res.status).toBe(403)
    expect(console.error).toHaveBeenCalled()
  })

  it('oversized body → 413 before parsing', async () => {
    // content-length is a forbidden header on a constructed Request, so stub it;
    // real Workers requests always carry it.
    const bigReq = {
      headers: { get: (h: string) => (h === 'content-length' ? '40000' : null) },
    } as unknown as Request
    const res = await POST(bigReq)
    expect(res.status).toBe(413)
  })
})
