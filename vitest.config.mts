import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['./test/**/*.test.ts'],
    benchmark: {
      include: ['./bench/**/*.bench.ts'],
    },
    typecheck: {
      enabled: true,
      tsconfig: './tsconfig.test.json',
      include: ['./test/**/*.test-d.ts'],
    },
    coverage: {
      provider: 'v8',
    },
  },
});
