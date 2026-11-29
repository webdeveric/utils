import { describe, it, expect } from 'vitest';

import { isNumericValue } from '../../src/predicate/isNumericValue.js';

describe('isNumericValue()', () => {
  it('Returns true for numeric strings', () => {
    expect(isNumericValue('12345')).toBeTruthy();
    expect(isNumericValue(Math.PI)).toBeTruthy();
    expect(isNumericValue(BigInt(1))).toBeTruthy();
  });

  it('Returns false for non-numeric strings', () => {
    expect(isNumericValue('abc')).toBeFalsy();
  });
});
