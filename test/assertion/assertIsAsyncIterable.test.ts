import { describe, it, expect } from 'vitest';

import { assertIsAsyncIterable } from '../../src/assertion/assertIsAsyncIterable.js';

describe('assertIsAsyncIterable()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsAsyncIterable(null);
    }).toThrow();

    expect(() => {
      assertIsAsyncIterable({
        async *[Symbol.asyncIterator]() {
          await 1;
          yield 1;
        },
      });
    }).not.toThrow();
  });
});
