import { describe, it, expect } from 'vitest';

import { isPositiveFiniteNumber } from '../../src/predicate/isPositiveFiniteNumber.js';

describe('isPositiveFiniteNumber()', () => {
  it('Returns true for valid inputs', () => {
    expect(isPositiveFiniteNumber(0)).toBeTruthy();
    expect(isPositiveFiniteNumber(123456)).toBeTruthy();
  });

  it('Returns false for invalid inputs', () => {
    [-123, Infinity, Number.NaN, 'bad input', false, null, {}].forEach((input) => {
      expect(isPositiveFiniteNumber(input)).toBeFalsy();
    });
  });
});
