import { describe, it, expect } from 'vitest';

import { assertIsBigIntArray } from '../../src/assertion/assertIsBigIntArray.js';

describe('assertIsBigIntArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsBigIntArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsBigIntArray([BigInt(1)]);
    }).not.toThrow();

    expect(() => {
      assertIsBigIntArray(['test']);
    }).toThrow();
  });
});
