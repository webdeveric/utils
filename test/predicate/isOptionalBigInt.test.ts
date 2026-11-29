import { describe, it, expect } from 'vitest';

import { isOptionalBigInt } from '../../src/predicate/isOptionalBigInt.js';

describe('isOptionalBigInt()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalBigInt(BigInt(1))).toBeTruthy();
    expect(isOptionalBigInt(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalBigInt(null)).toBeFalsy();
    expect(isOptionalBigInt('test')).toBeFalsy();
  });
});
