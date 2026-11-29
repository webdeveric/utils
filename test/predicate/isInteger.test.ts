import { describe, it, expect } from 'vitest';

import { isInteger } from '../../src/predicate/isInteger.js';

describe('isInteger()', () => {
  it('Returns true for valid inputs', () => {
    [0, 1, -1].forEach((input) => {
      expect(isInteger(input)).toBeTruthy();
    });
  });

  it('Returns false for invalid inputs', () => {
    [Infinity, Number.NaN, 'bad input', false, null, {}, Math.PI].forEach((input) => {
      expect(isInteger(input)).toBeFalsy();
    });
  });
});
