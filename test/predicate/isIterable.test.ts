import { describe, it, expect } from 'vitest';

import { isIterable } from '../../src/predicate/isIterable.js';

describe('isIterable()', () => {
  it('Returns true for valid input', () => {
    expect(
      isIterable({
        *[Symbol.iterator]() {
          yield 1;
        },
      }),
    ).toBeTruthy();
  });
});
