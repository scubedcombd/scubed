// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import { validateContact, buildBookingRedirect, buildLeadEmail } from '@/lib/contact'
import { POST } from '@/app/api/contact/route'
import { BOOKING_URL, CONTACT_EMAIL } from '@/lib/constants'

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

describe('buildBookingRedirect', () => {
  it('composes the cal.com url with encoded prefill', () => {
    const url = buildBookingRedirect({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      company: 'Analytical Engines',
      timeline: 'ASAP',
      message: 'Automate reports',
    })
    const parsed = new URL(url)
    expect(`${parsed.origin}${parsed.pathname}`).toBe(BOOKING_URL)
    expect(parsed.searchParams.get('name')).toBe('Ada Lovelace')
    expect(parsed.searchParams.get('email')).toBe('ada@example.com')
    expect(parsed.searchParams.get('notes')).toBe(
      'Company: Analytical Engines\nTimeline: ASAP\n\nAutomate reports',
    )
  })

  it('omits empty company and timeline from notes', () => {
    const url = buildBookingRedirect({
      name: 'Bob',
      email: 'bob@example.com',
      company: '',
      timeline: '',
      message: 'Just a note',
    })
    expect(new URL(url).searchParams.get('notes')).toBe('Just a note')
  })
})

describe('buildLeadEmail', () => {
  it('builds a resend payload with company in the subject', () => {
    const email = buildLeadEmail({
      name: 'Ada',
      email: 'ada@example.com',
      company: 'AE',
      timeline: 'ASAP',
      message: 'Hi',
    })
    expect(email.from).toBe('S Cubed Website <leads@scubed.co>')
    expect(email.to).toEqual([CONTACT_EMAIL])
    expect(email.subject).toBe('New inquiry: Ada (AE)')
    expect(email.text).toContain('ada@example.com')
    expect(email.text).toContain('Hi')
  })

  it('omits company from the subject when absent', () => {
    const email = buildLeadEmail({
      name: 'Ada',
      email: 'ada@example.com',
      company: '',
      timeline: '',
      message: 'Hi',
    })
    expect(email.subject).toBe('New inquiry: Ada')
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
      if (u.includes('api.resend.com')) {
        return new Response(JSON.stringify({ id: 'email_1' }), { status: 200 })
      }
      return new Response('{}', { status: 200 })
    })
    vi.stubGlobal('fetch', fetchMock)
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('honeypot filled → 303 to the plain booking url, sends no email', async () => {
    const res = await POST(
      formRequest({ ...validData, website: 'http://spam', 'cf-turnstile-response': 'tok' }),
    )
    expect(res.status).toBe(303)
    expect(res.headers.get('Location')).toBe(BOOKING_URL)
    const resendCalls = fetchMock.mock.calls.filter(([u]) => String(u).includes('resend'))
    expect(resendCalls.length).toBe(0)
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

  it('valid + turnstile ok + resend ok → 303 to prefilled booking, resend called with key', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test_resend_key')
    const res = await POST(formRequest({ ...validData, 'cf-turnstile-response': 'tok' }))
    expect(res.status).toBe(303)
    const expected = buildBookingRedirect({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      company: 'Analytical Engines',
      timeline: 'ASAP',
      message: 'We want to automate reports.',
    })
    expect(res.headers.get('Location')).toBe(expected)
    const resendCall = fetchMock.mock.calls.find(([u]) => String(u).includes('resend'))
    expect(resendCall).toBeDefined()
    const init = resendCall![1] as RequestInit
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer test_resend_key')
  })

  it('resend throws → still 303', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test_resend_key')
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const u = String(input)
      if (u.includes('siteverify')) {
        return new Response(JSON.stringify({ success: true }), { status: 200 })
      }
      throw new Error('network down')
    })
    const res = await POST(formRequest({ ...validData, 'cf-turnstile-response': 'tok' }))
    expect(res.status).toBe(303)
  })

  it('no RESEND_API_KEY → dry-run warning, still 303', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    const res = await POST(formRequest({ ...validData, 'cf-turnstile-response': 'tok' }))
    expect(res.status).toBe(303)
    expect(console.warn).toHaveBeenCalled()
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
