import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:3000'

test.describe('Smoke', () => {
  test('landing page loads with hero headline', async ({ page }) => {
    const res = await page.goto(BASE)
    expect(res?.status()).toBe(200)
    await expect(page.getByText('AI that ships')).toBeVisible()
    await expect(page.locator('main')).toBeVisible()
  })

  test('hive page loads with headline', async ({ page }) => {
    const res = await page.goto(`${BASE}/hive`)
    expect(res?.status()).toBe(200)
    await expect(page.getByText('AI under your own keys')).toBeVisible()
  })

  test('insights page loads with headline', async ({ page }) => {
    const res = await page.goto(`${BASE}/insights`)
    expect(res?.status()).toBe(200)
    await expect(page.getByText('Work, writing')).toBeVisible()
  })

  test('an article page loads when one is published', async ({ page }) => {
    await page.goto(`${BASE}/insights`)
    const firstArticle = page.locator('a[href^="/writing/"]').first()
    if ((await firstArticle.count()) === 0) {
      test.info().annotations.push({ type: 'skip', description: 'no published writings seeded' })
      return
    }
    const href = await firstArticle.getAttribute('href')
    expect(href).toBeTruthy()
    const res = await page.goto(`${BASE}${href}`)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1').first()).toBeVisible()
  })

  test('privacy page loads', async ({ page }) => {
    const res = await page.goto(`${BASE}/privacy`)
    expect(res?.status()).toBe(200)
    await expect(page.locator('main')).toBeVisible()
  })

  test('unknown route returns 404 and renders a not-found page', async ({ page }) => {
    const res = await page.goto(`${BASE}/nope`)
    expect(res?.status()).toBe(404)
    await expect(page.getByText(/not found|404|page.*doesn|find/i).first()).toBeVisible()
  })

  test('nav link navigates from home to hive', async ({ page }) => {
    await page.goto(BASE)
    await page.locator('nav.scu-nav a[href="/hive"]').first().click()
    await expect(page).toHaveURL(`${BASE}/hive`)
    await expect(page.getByText('AI under your own keys')).toBeVisible()
  })

  test('contact submit with dummy turnstile redirects to /thanks with prefill fragment', async ({
    request,
  }) => {
    // Dev uses Cloudflare's always-pass test secret, so any non-empty token
    // verifies. maxRedirects:0 captures the 303 without following it.
    const res = await request.post(`${BASE}/api/contact`, {
      form: {
        name: 'QA Smoke',
        email: 'qa@example.com',
        company: 'Example',
        timeline: 'Exploring',
        message: 'Automated smoke test submission.',
        website: '',
        'cf-turnstile-response': 'dummy-token',
      },
      maxRedirects: 0,
    })
    expect(res.status()).toBe(303)
    const location = res.headers()['location']
    // Prefill rides in the fragment (client-only), never the server-visible path.
    expect(location.startsWith('/thanks#')).toBe(true)
    const params = new URLSearchParams(location.split('#')[1])
    expect(params.get('name')).toBe('QA Smoke')
    expect(params.get('email')).toBe('qa@example.com')
    expect(params.get('notes')).toContain('Automated smoke test submission.')
  })

  test('contact form on home lands on /thanks and auto-forwards to the cal.com prefill', async ({
    page,
  }) => {
    // Block the Turnstile widget script: dev's dummy secret verifies any token,
    // so inject one directly instead of waiting on the external widget network.
    await page.route('https://challenges.cloudflare.com/**', (r) => r.abort())
    // Intercept the final offsite hop so we assert its target without loading cal.com.
    await page.route('https://cal.com/**', (r) =>
      r.fulfill({ contentType: 'text/html', body: '<html><body>cal stub</body></html>' }),
    )

    await page.goto(BASE)
    await page.locator('input[name="name"]').fill('QA Browser')
    await page.locator('input[name="email"]').fill('qa-browser@example.com')
    await page.locator('input[name="company"]').fill('Example Co')
    await page.locator('select[name="timeline"]').selectOption('Exploring')
    await page.locator('textarea[name="message"]').fill('Browser e2e submission.')
    await page.evaluate(() => {
      const form = document.querySelector('form[action="/api/contact"]')
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = 'cf-turnstile-response'
      input.value = 'dummy-e2e-token'
      form?.appendChild(input)
    })
    await page.locator('form[action="/api/contact"] button[type="submit"]').click()

    // /thanks reads the fragment and window.location.replace()s to the prefill.
    await page.waitForURL(/cal\.com\/sakibsadmanshajib\/30min/)
    const url = new URL(page.url())
    expect(url.searchParams.get('name')).toBe('QA Browser')
    expect(url.searchParams.get('email')).toBe('qa-browser@example.com')
    expect(url.searchParams.get('notes')).toContain('Browser e2e submission.')
  })

  test('sitemap.xml is served', async ({ request }) => {
    const res = await request.get(`${BASE}/sitemap.xml`)
    expect(res.status()).toBe(200)
  })

  test('robots.txt is served', async ({ request }) => {
    const res = await request.get(`${BASE}/robots.txt`)
    expect(res.status()).toBe(200)
  })
})
