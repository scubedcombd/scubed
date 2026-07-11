// Static export build for the free Cloudflare static-assets deployment.
//
// `output: 'export'` cannot compile route handlers or the Payload admin, so we
// temporarily move the non-exportable route trees out of src/app, run
// `STATIC_EXPORT=1 next build` (writes ./out), then ALWAYS put them back, even
// on crash or Ctrl-C. Nothing here is committed in a stashed state: the moves
// live only for the duration of one build.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const stashRoot = path.join(repoRoot, '.static-build-stash')

// Route trees a static export cannot produce: the contact route handler, the
// example route, the whole Payload group (admin + REST/GraphQL), and the
// experimental global-not-found document (not export-compatible; the
// (frontend) not-found becomes 404.html instead).
const STASH = ['src/app/(payload)', 'src/app/api', 'src/app/my-route', 'src/app/global-not-found.tsx']

/** @type {{ from: string, to: string }[]} */
const moved = []
let restored = false

function stash() {
  fs.rmSync(stashRoot, { recursive: true, force: true })
  fs.mkdirSync(stashRoot, { recursive: true })
  for (const rel of STASH) {
    const from = path.join(repoRoot, rel)
    if (!fs.existsSync(from)) continue
    const to = path.join(stashRoot, rel.replaceAll('/', '__'))
    fs.renameSync(from, to)
    moved.push({ from, to })
  }
}

function restore() {
  if (restored) return
  restored = true
  for (const { from, to } of moved) {
    fs.mkdirSync(path.dirname(from), { recursive: true })
    fs.renameSync(to, from)
  }
  fs.rmSync(stashRoot, { recursive: true, force: true })
}

// Restore on Ctrl-C / kill so an interrupted build never leaves src/app gutted.
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    restore()
    process.exit(1)
  })
}

// Export always writes a 404 page; make sure it lands at out/404.html (what the
// static-assets 404-page handling serves) whichever filename Next used.
function ensure404() {
  const out = path.join(repoRoot, 'out')
  const target = path.join(out, '404.html')
  if (fs.existsSync(target)) return
  const nested = path.join(out, '404', 'index.html')
  if (fs.existsSync(nested)) {
    fs.copyFileSync(nested, target)
    return
  }
  throw new Error('static export produced no 404 page (out/404.html missing)')
}

stash()
try {
  const result = spawnSync('pnpm', ['exec', 'next', 'build'], {
    cwd: repoRoot,
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: '1',
      NODE_OPTIONS: '--no-deprecation --max-old-space-size=8000',
    },
  })
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1
  } else {
    ensure404()
  }
} finally {
  restore()
}
