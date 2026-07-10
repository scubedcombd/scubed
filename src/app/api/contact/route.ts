import { buildBookingRedirect, buildLeadEmail, validateContact } from '@/lib/contact'
import { BOOKING_URL } from '@/lib/constants'

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const RESEND_API_URL = 'https://api.resend.com/emails'
// Cloudflare's documented always-passes test secret; overridden by env in prod.
const DUMMY_TURNSTILE_SECRET = '1x0000000000000000000000000000000AA'

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function seeOther(location: string): Response {
  return new Response(null, { status: 303, headers: { Location: location } })
}

async function verifyTurnstile(token: string, remoteip: string): Promise<boolean> {
  if (!token) return false
  const secret = process.env.TURNSTILE_SECRET_KEY || DUMMY_TURNSTILE_SECRET
  const body = new URLSearchParams({ secret, response: token })
  if (remoteip) body.set('remoteip', remoteip)
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body })
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch {
    return false
  }
}

async function sendLeadEmail(fields: Parameters<typeof buildLeadEmail>[0]): Promise<void> {
  const email = buildLeadEmail(fields)
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.warn('[contact] RESEND_API_KEY not set, dry run:', email.subject)
    return
  }
  try {
    const res = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(email),
    })
    if (!res.ok) {
      console.error('[contact] Resend responded', res.status)
    }
  } catch (err) {
    console.error('[contact] Resend request failed:', err)
  }
}

export async function POST(request: Request): Promise<Response> {
  const form = await request.formData()
  const data: Record<string, string> = {}
  for (const [key, value] of form.entries()) {
    if (typeof value === 'string') data[key] = value
  }

  // Honeypot: bots that fill the hidden field get a silent success redirect
  // (no email, no prefill) so they never learn they were detected.
  if ((data.website ?? '').trim() !== '') {
    return seeOther(BOOKING_URL)
  }

  const result = validateContact(data)
  if (!result.ok) {
    return json({ error: result.error }, 422)
  }

  const remoteip = request.headers.get('CF-Connecting-IP') ?? ''
  const passed = await verifyTurnstile(data['cf-turnstile-response'] ?? '', remoteip)
  if (!passed) {
    return json({ error: 'verification failed' }, 403)
  }

  await sendLeadEmail(result.fields)

  return seeOther(buildBookingRedirect(result.fields))
}
