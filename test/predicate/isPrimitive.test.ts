import { describe, it, expect } from 'vitest';

import { isPrimitive } from '../../src/predicate/isPrimitive.js';

describe('isPrimitive()', () => {
  it('Returns true for valid input', () => {
    ['string', 1, BigInt(1), true, undefined, Symbol(), null].forEach((input) => {
      expect(isPrimitive(input)).toBeTruthy();
    });
  });

  it('Returns false for invalid input', () => {
    [['test'], {}, Promise.resolve()].forEach((input) => {
      expect(isPrimitive(input)).toBeFalsy();
    });
  });
});
