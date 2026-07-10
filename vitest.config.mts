import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['tests/int/**/*.int.spec.ts'],
    // Each int spec opens a miniflare-backed D1 (getPlatformProxy in
    // payload.config) against one shared on-disk sqlite. Parallel forks race for
    // its write lock and fail intermittently with SQLITE_BUSY / D1 internal
    // error, so run all files sequentially in a single fork.
    pool: 'forks',
    poolOptions: { forks: { singleFork: true } },
    fileParallelism: false,
  },
})
