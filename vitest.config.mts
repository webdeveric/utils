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
      // This config has no project references, so imports resolve to `src` instead of the declarations in `dist`.
      tsconfig: './tsconfig.vitest.json',
      include: ['./test/**/*.test-d.ts'],
    },
    coverage: {
      provider: 'v8',
    },
  },
});
