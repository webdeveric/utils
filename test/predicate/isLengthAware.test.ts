import { describe, it, expect } from 'vitest';

import { isLengthAware } from '../../src/predicate/isLengthAware.js';

describe('isLengthAware()', () => {
  it('Returns true for valid inputs', () => {
    expect(isLengthAware([])).toBeTruthy();
    expect(isLengthAware({ length: 1 })).toBeTruthy();
  });

  it('Returns false for invalid inputs', () => {
    [-123, Infinity, Number.NaN, 'bad input', false, null, { pi: Math.PI }].forEach((input) => {
      expect(isLengthAware(input)).toBeFalsy();
    });
  });
});
