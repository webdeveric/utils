import { describe, it, expect } from 'vitest';

import { assertIsInteger } from '../../src/assertion/assertIsInteger.js';

describe('assertIsInteger()', () => {
  it('Throws when input is invalid', () => {
    ['not a number', Number.NaN, Infinity, Math.PI].forEach((input) => {
      expect(() => {
        assertIsInteger(input);
      }).toThrow();
    });

    [0, -1, 2].forEach((input) => {
      expect(() => {
        assertIsInteger(input);
      }).not.toThrow();
    });
  });
});
