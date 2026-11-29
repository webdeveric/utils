import { describe, it, expect } from 'vitest';

import { isAsyncIterable } from '../../src/predicate/isAsyncIterable.js';

describe('isAsyncIterable()', () => {
  it('Returns true for valid input', () => {
    expect(
      isAsyncIterable({
        async *[Symbol.asyncIterator]() {
          await 1;
          yield 1;
        },
      }),
    ).toBeTruthy();
  });
});
