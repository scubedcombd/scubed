// Standalone contact-form Worker for the free static deployment.
//
// The static site (Cloudflare static assets) cannot run the Next /api/contact
// route handler, so this tiny module Worker takes its place on the free tier. It
// reuses the exact validation and redirect helpers the Next route uses, so the
// two stay in lockstep; only the Turnstile secret source differs (a Worker
// secret binding here, process.env in the Next route).
import { buildThanksRedirect, validateContact } from '../../src/lib/contact'

interface Env {
  // Bound via `wrangler secret put TURNSTILE_SECRET_KEY`. Fail closed if absent.
  TURNSTILE_SECRET_KEY?: string
  // Shared `scubed-media` R2 bucket (see main wrangler.jsonc), submissions land
  // under the "contact-submissions/" prefix.
  R2: R2Bucket
}

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const MAX_BODY_BYTES = 32768

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

// Relative Location so the redirect stays on whichever host the form was posted
// to (scubed.co or scubed.com.bd); an absolute URL would pin it to one domain.
function seeOther(location: string): Response {
  return new Response(null, { status: 303, headers: { Location: location } })
}

async function verifyTurnstile(secret: string, token: string, remoteip: string): Promise<boolean> {
  if (!token) return false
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

const handler = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') {
      return json({ error: 'method not allowed' }, 405)
    }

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

    // Fail closed: a missing secret must reject, never silently open the gate.
    const secret = env.TURNSTILE_SECRET_KEY ?? ''
    if (!secret) {
      console.error('[contact] TURNSTILE_SECRET_KEY not configured')
      return json({ error: 'verification failed' }, 403)
    }

    const remoteip = request.headers.get('CF-Connecting-IP') ?? ''
    const passed = await verifyTurnstile(secret, data['cf-turnstile-response'] ?? '', remoteip)
    if (!passed) {
      return json({ error: 'verification failed' }, 403)
    }

    // Best-effort capture: an R2 write failure must never block the redirect.
    try {
      const key = `contact-submissions/${new Date().toISOString()}-${crypto.randomUUID()}.json`
      const { name, company, email, timeline, message } = result.fields
      const payload = {
        name,
        company,
        email,
        timeline,
        message,
        submittedAt: new Date().toISOString(),
      }
      await env.R2.put(key, JSON.stringify(payload), {
        httpMetadata: { contentType: 'application/json' },
      })
    } catch (error) {
      console.error('[contact] R2 write failed', error)
    }

    return seeOther(buildThanksRedirect(result.fields))
  },
}

export default handler
