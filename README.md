# S Cubed Website

Marketing site and CMS for S Cubed, built on Next.js and Payload, deployed to Cloudflare Workers.

## Stack

- **Next.js 15** (App Router, React 19)
- **Payload 3** CMS (admin at `/admin`)
- **Cloudflare Workers** via [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare)
- **D1** (SQLite) for content, **R2** for media
- **Cloudflare Turnstile** anti-spam on the contact form
- **pnpm** package manager, **Node 24+**

## Local development

```bash
pnpm install          # install deps
cp .env.example .env  # then fill in the values below
pnpm dev              # http://localhost:3000  (admin at /admin)
pnpm seed             # seed sample content
```

### Environment

Copy `.env.example` to `.env` and set:

- `PAYLOAD_SECRET` — any random string locally (`openssl rand -hex 32`).
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` — use Cloudflare's
  [always-pass test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)
  locally so dev never calls the real challenge network.

`.env` is gitignored. The production site key is baked in as a code default; the
production secret key and `PAYLOAD_SECRET` are stored as Cloudflare Worker secrets.

## Testing

```bash
pnpm test        # integration + e2e
pnpm test:int    # vitest integration tests (local miniflare D1)
pnpm test:e2e    # playwright e2e (uses system Google Chrome)
```

Both suites run against a local miniflare-backed D1. If the schema does not exist
yet (fresh checkout), build it first with `pnpm payload migrate`.

## Deploy

Deployment is automated: **merge to `main`** and the
[`deploy` workflow](.github/workflows/deploy.yml) runs the remote D1 migrations,
builds the Worker, and deploys it to Cloudflare. Every pull request and push to
`main` runs [CI](.github/workflows/ci.yml): lint, typecheck, integration, e2e, build.

> Requires the Cloudflare account to be on **Workers Paid** — the free plan's 3 MB
> Worker size limit rejects this bundle.

To deploy manually:

```bash
pnpm run deploy   # migrate remote D1, build, and deploy the Worker
```

---

## Template reference (Payload Cloudflare D1)

> The project was bootstrapped from Payload's `with-cloudflare-d1` template. The
> reference notes below are kept for the Cloudflare/Payload specifics.

### How it works

Out of the box, using [`Wrangler`](https://developers.cloudflare.com/workers/wrangler/) will automatically create local bindings for you to connect to the remote services and it can even create a local mock of the services you're using with Cloudflare.

Payload is pre-configured with the following:

#### Collections

See the [Collections](https://payloadcms.com/docs/configuration/collections) docs for details on how to extend this functionality.

- **Users (Authentication)** — auth-enabled collection with access to the admin panel. See the [Authentication](https://payloadcms.com/docs/authentication/overview#authentication-overview) docs.
- **Media** — the uploads-enabled collection.

#### Image Storage (R2)

Images are served from an R2 bucket, which you can further configure to use a CDN.

#### D1 Database

The Worker has direct access to a D1 SQLite database which Wrangler can connect to locally; note there is no connection string as with other providers.

You can enable read replicas by adding `readReplicas: 'first-primary'` in the DB adapter and enabling it on your D1 Cloudflare dashboard. See the [D1 read replicas docs](https://payloadcms.com/docs/database/sqlite#d1-read-replicas).

### Working with Cloudflare

After installing dependencies locally, authenticate with Wrangler:

```bash
pnpm wrangler login
```

Wrangler automatically binds your services for local development when you run `pnpm dev`.

### Deployments

Create migrations before deploying:

```bash
pnpm payload migrate:create
```

Then `pnpm run deploy` spins up Wrangler in `production` mode, runs migrations, builds the app, and deploys the bundle.

### Enabling logs

Logs are opt-in because they run against your quota. Enable them in one click in the Cloudflare panel ([docs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#enable-workers-logs)).

#### Logger Configuration

This template includes a custom console-based logger compatible with Cloudflare Workers. Payload's default `pino-pretty` logger relies on Node.js APIs not available in Workers and would cause `fs.write is not implemented` errors.

The custom logger in `payload.config.ts` routes logs through `console.*`, outputs JSON for Cloudflare observability, and is only active in production. Control the level via `PAYLOAD_LOG_LEVEL` (e.g. `debug`, `info`, `warn`, `error`).

#### Diagnostic Channel Errors

"Failed to publish diagnostic channel message" errors typically come from the `undici` HTTP client. The Media collection sets `skipSafeFetch: true` to use native fetch instead. Cloudflare Workers run in an [isolated environment that cannot access private IP ranges](https://developers.cloudflare.com/workers-vpc/examples/route-across-private-services/) by default, which makes `skipSafeFetch` safe here.

### Known issues

- **GraphQL** — full support is not currently guaranteed when deployed, pending an [upstream Workers fix](https://github.com/cloudflare/workerd/issues/5175).
- **Worker size limits** — deploy on the Paid Workers plan due to the 3 MB [size limit](https://developers.cloudflare.com/workers/platform/limits/#worker-size).

### Questions

For Payload issues or questions, reach out on [Discord](https://discord.com/invite/payload) or start a [GitHub discussion](https://github.com/payloadcms/payload/discussions).

