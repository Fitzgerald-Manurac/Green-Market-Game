import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Project Pages URL for Fitzgerald-Manurac/Green-Market-Game.
  // Android builds use `vite build --base ./` instead.
  base: '/Green-Market-Game/',
  build: {
    rollupOptions: { output: { manualChunks: { three: ['three'] } } },
    chunkSizeWarningLimit: 1600,
  },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
