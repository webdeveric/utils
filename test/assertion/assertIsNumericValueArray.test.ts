import { describe, it, expect } from 'vitest';

import { assertIsNumericValueArray } from '../../src/assertion/assertIsNumericValueArray.js';

describe('assertIsNumericValueArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNumericValueArray(['abc']);
    }).toThrow();

    expect(() => {
      assertIsNumericValueArray([1, '2', BigInt(3)]);
    }).not.toThrow();
  });
});
