// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from '@opennextjs/cloudflare/config'
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache'
import { withRegionalCache } from '@opennextjs/cloudflare/overrides/incremental-cache/regional-cache'

// R2-backed incremental cache: ISR/SSG pages and fetch() results persist in R2
// (NEXT_INC_CACHE_R2_BUCKET) instead of being recomputed per request. It is
// fronted by a regional edge cache in "long-lived" mode with a 24h default TTL,
// because this site changes rarely, so cache aggressively.
// On-demand revalidation still busts entries when content is published, so a
// long TTL does not pin genuinely stale pages. Lower defaultLongLivedTtlSec if
// staleness ever becomes a problem. https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(r2IncrementalCache, {
    mode: 'long-lived',
    defaultLongLivedTtlSec: 86400, // 24h
  }),
})
