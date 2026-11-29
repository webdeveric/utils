import { describe, it, expect } from 'vitest';

import { assertIsPositiveFiniteNumber } from '../../src/assertion/assertIsPositiveFiniteNumber.js';

describe('assertIsPositiveFiniteNumber()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsPositiveFiniteNumber(false);
    }).toThrow();

    expect(() => {
      assertIsPositiveFiniteNumber(1);
    }).not.toThrow();
  });
});
