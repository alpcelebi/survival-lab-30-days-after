import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works from any GitHub Pages repository subdirectory.
export default defineConfig({
  base: './',
  plugins: [react()],
  // The static bilingual content library (4 scenarios, ~200 events) lives in the main chunk by design.
  build: { target: 'es2020', chunkSizeWarningLimit: 1400 },
  test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] },
} as any);
