import { BOOKING_URL } from '@/lib/constants'

export interface ContactFields {
  name: string
  email: string
  company: string
  timeline: string
  message: string
}

// The false branch carries `fields?: never` and the true branch `error?: never`
// so both members expose both keys. tsconfig sets strictNullChecks: false, under
// which a bare boolean discriminant does not narrow, so `if (!result.ok)` would
// otherwise leave `result.error` unresolved. This keeps access type-safe with no
// runtime change.
export type ValidateResult =
  { ok: true; fields: ContactFields; error?: never } | { ok: false; error: string; fields?: never }

const TIMELINES = ['ASAP', 'This quarter', 'Exploring']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_SHORT = 200
const MAX_MESSAGE = 5000

export function validateContact(data: Record<string, string>): ValidateResult {
  // Honeypot: a real user never sees this field, so any value means a bot.
  if ((data.website ?? '').trim() !== '') {
    return { ok: false, error: 'spam' }
  }

  // Flatten control chars (incl. CR/LF) to spaces on single-line fields, and
  // strip them from the message except newlines, to block header/log injection.
  const flatten = (s: string) => s.replace(/[\r\n\x00-\x1f\x7f]/g, ' ')
  const name = flatten((data.name ?? '').trim())
  const email = (data.email ?? '').trim()
  const company = flatten((data.company ?? '').trim())
  const timeline = (data.timeline ?? '').trim()
  const message = (data.message ?? '').trim().replace(/[\x00-\x09\x0b-\x1f\x7f]/g, '')

  if (!name) return { ok: false, error: 'Name is required' }
  if (!email) return { ok: false, error: 'Email is required' }
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'A valid email is required' }
  if (!message) return { ok: false, error: 'Message is required' }
  if (name.length > MAX_SHORT) return { ok: false, error: 'Name is too long' }
  if (company.length > MAX_SHORT) return { ok: false, error: 'Company is too long' }
  if (message.length > MAX_MESSAGE) return { ok: false, error: 'Message is too long' }
  if (timeline && !TIMELINES.includes(timeline)) {
    return { ok: false, error: 'Invalid timeline' }
  }

  return { ok: true, fields: { name, email, company, timeline, message } }
}

// Server side. Encode the prefill into the URL *fragment* of the /thanks
// redirect. A fragment is never sent to the server on the follow-up GET, so the
// name/email/message stay out of request logs and Cloudflare Web Analytics.
// The client turns this fragment back into the Cal.com URL (parseThanksFragment).
export function buildThanksRedirect(f: ContactFields): string {
  const lines: string[] = []
  if (f.company) lines.push(`Company: ${f.company}`)
  if (f.timeline) lines.push(`Timeline: ${f.timeline}`)
  const notes = lines.length ? `${lines.join('\n')}\n\n${f.message}` : f.message

  const params = new URLSearchParams({ name: f.name, email: f.email, notes })
  return `/thanks#${params.toString()}`
}

// Client side. Map the /thanks fragment onto the Cal.com prefill URL. An empty
// fragment (honeypot redirect or a direct visit) falls back to the plain URL.
export function parseThanksFragment(hash: string): string {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const name = params.get('name') ?? ''
  const email = params.get('email') ?? ''
  const notes = params.get('notes') ?? ''
  if (!name && !email && !notes) return BOOKING_URL

  const out = new URLSearchParams({ name, email, notes })
  return `${BOOKING_URL}?${out.toString()}`
}
