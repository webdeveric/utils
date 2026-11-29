import { describe, it, expect } from 'vitest';

import { assertIsPromiseRejectedResult } from '../../src/assertion/assertIsPromiseRejectedResult.js';

describe('assertIsPromiseRejectedResult()', () => {
  it('Throws when input is invalid', async () => {
    const [resolved, rejected] = await Promise.allSettled([Promise.resolve(), Promise.reject(new Error('test'))]);

    expect(() => {
      assertIsPromiseRejectedResult(resolved);
    }).toThrow();

    expect(() => {
      assertIsPromiseRejectedResult(rejected);
    }).not.toThrow();
  });
});
