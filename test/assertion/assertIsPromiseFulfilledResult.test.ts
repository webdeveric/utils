import { describe, it, expect } from 'vitest';

import { assertIsPromiseFulfilledResult } from '../../src/assertion/assertIsPromiseFulfilledResult.js';

describe('assertIsPromiseFulfilledResult()', () => {
  it('Throws when input is invalid', async () => {
    const [resolved, rejected] = await Promise.allSettled([Promise.resolve(), Promise.reject(new Error('test'))]);

    expect(() => {
      assertIsPromiseFulfilledResult(rejected);
    }).toThrow();

    expect(() => {
      assertIsPromiseFulfilledResult(resolved);
    }).not.toThrow();
  });
});
