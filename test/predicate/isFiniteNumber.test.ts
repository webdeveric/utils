import { describe, it, expect } from 'vitest';

import { isFiniteNumber } from '../../src/predicate/isFiniteNumber.js';

describe('isFiniteNumber()', () => {
  it('Returns true for valid input', () => {
    expect(isFiniteNumber(123)).toBeTruthy();
    expect(isFiniteNumber(123.456)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isFiniteNumber(Number.NaN)).toBeFalsy();
    expect(isFiniteNumber(Infinity)).toBeFalsy();
  });
});
