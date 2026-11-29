import { describe, it, expect } from 'vitest';

import { isPositiveInteger } from '../../src/predicate/isPositiveInteger.js';

describe('isPositiveInteger()', () => {
  it('Returns true for valid inputs', () => {
    [0, -0, 1, 1000].forEach((input) => {
      expect(isPositiveInteger(input)).toBeTruthy();
    });
  });

  it('Returns false for invalid inputs', () => {
    [-1000, -Infinity, Number.NaN, 'bad input', false, null, {}].forEach((input) => {
      expect(isPositiveInteger(input)).toBeFalsy();
    });
  });
});
