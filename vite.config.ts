
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  test: {
    environment: 'jsdom',

    setupFiles: [
      './src/tests/setup.ts',
    ],

    coverage: {
      provider: 'v8',

      reporter: [
        'text',
        'html',
        'json-summary',
      ],

      include: [
        'src/**/*.{ts,tsx}',
      ],

      exclude: [
        'src/tests/**',
        'src/main.tsx',
        'src/**/*.d.ts',
        'src/interfaces/**',
      ],

      thresholds: {
        statements: 90,
        branches: 85,
        functions: 90,
        lines: 90,
    },
    },
  },
})
