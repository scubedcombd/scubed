import { withPayload } from '@payloadcms/next/withPayload'

// STATIC_EXPORT=1 (set by scripts/build-static.mjs) switches the build to a
// fully static export of the public (frontend) site for the free Cloudflare
// static-assets deployment. The dynamic Payload app is unaffected: a normal
// build leaves this branch off and behaves exactly as before.
const isStaticExport = Boolean(process.env.STATIC_EXPORT)

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // export has no image optimization server, so images must be unoptimized.
    ...(isStaticExport ? { unoptimized: true } : {}),
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  ...(isStaticExport ? { output: 'export' as const } : {}),
  // Packages with Cloudflare Workers (workerd) specific code
  // Read more: https://opennext.js.org/cloudflare/howtos/workerd
  serverExternalPackages: ['jose', 'pg-cloudflare'],

  // (frontend) and (payload) route groups have no shared root layout, so a
  // top-level unmatched URL cannot render a segment not-found. This enables
  // app/global-not-found.tsx to brand those 404s. Experimental in Next 15.
  // Export has no runtime to serve a global 404 document, and the experimental
  // handler is not export-compatible, so it is disabled there; build-static.mjs
  // emits a branded out/404.html from the (frontend) not-found instead.
  ...(isStaticExport ? {} : { experimental: { globalNotFound: true } }),

  // Your Next.js config here
  webpack: (webpackConfig: any) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
