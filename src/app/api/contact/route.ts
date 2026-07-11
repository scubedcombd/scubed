import { buildThanksRedirect, validateContact } from '@/lib/contact'

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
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
  // Fail closed: the dummy always-pass secret is allowed only outside production.
  // A missing secret in production must reject, not silently open the bot gate.
  const secret =
    process.env.TURNSTILE_SECRET_KEY ||
    (process.env.NODE_ENV !== 'production' ? DUMMY_TURNSTILE_SECRET : '')
  if (!secret) {
    console.error('[contact] TURNSTILE_SECRET_KEY not configured')
    return false
  }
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

const MAX_BODY_BYTES = 32768

export async function POST(request: Request): Promise<Response> {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return json({ error: 'payload too large' }, 413)
  }

  const form = await request.formData()
  const data: Record<string, string> = {}
  for (const [key, value] of form.entries()) {
    if (typeof value === 'string') data[key] = value
  }

  // Honeypot: bots that fill the hidden field get a silent success redirect to
  // /thanks with no prefill fragment, so they never learn they were detected.
  if ((data.website ?? '').trim() !== '') {
    return seeOther('/thanks')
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

  return seeOther(buildThanksRedirect(result.fields))
}
