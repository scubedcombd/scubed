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
    // payload.config) against one shared on-disk sqlite. Running files in
    // parallel races the write lock (SQLITE_BUSY / D1 internal error), so
    // serialize them. Vitest 4 removed poolOptions; fileParallelism:false is the
    // serialization lever now.
    pool: 'forks',
    fileParallelism: false,
  },
})
