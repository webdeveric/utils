import { describe, it, expect } from 'vitest';

import { assertIsPositiveInteger } from '../../src/assertion/assertIsPositiveInteger.js';

describe('assertIsPositiveInteger()', () => {
  it('Throws when input is invalid', () => {
    [-1, 'not a number', Number.NaN, Infinity, Math.PI].forEach((input) => {
      expect(() => {
        assertIsPositiveInteger(input);
      }).toThrow();
    });

    [0, -0, 1].forEach((input) => {
      expect(() => {
        assertIsPositiveInteger(input);
      }).not.toThrow();
    });
  });
});
