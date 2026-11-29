import { describe, it, expect } from 'vitest';

import { assertIsFiniteNumber } from '../../src/assertion/assertIsFiniteNumber.js';

describe('assertIsFiniteNumber()', () => {
  it('Throws when input is invalid', () => {
    ['not a number', Number.NaN, Infinity, -Infinity].forEach((input) => {
      expect(() => {
        assertIsFiniteNumber(input);
      }).toThrow();
    });

    [0, -1, 2, 3.14].forEach((input) => {
      expect(() => {
        assertIsFiniteNumber(input);
      }).not.toThrow();
    });
  });
});
