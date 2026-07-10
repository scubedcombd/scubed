import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:3000'
const BOOKING = 'cal.com/sakibsadmanshajib/30min'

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

  test('contact submit with dummy turnstile redirects to booking', async ({ request }) => {
    // Dev uses Cloudflare's always-pass test secret, so any non-empty token
    // verifies. maxRedirects:0 captures the 303 without following it offsite.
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
    expect(res.headers()['location']).toContain(BOOKING)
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
