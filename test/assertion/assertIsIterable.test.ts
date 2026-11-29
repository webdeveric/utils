import { describe, it, expect } from 'vitest';

import { assertIsIterable } from '../../src/assertion/assertIsIterable.js';

describe('assertIsIterable()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsIterable(null);
    }).toThrow();

    expect(() => {
      assertIsIterable({
        *[Symbol.iterator]() {
          yield 1;
        },
      });
    }).not.toThrow();
  });
});
