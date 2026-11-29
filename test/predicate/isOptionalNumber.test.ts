import { describe, it, expect } from 'vitest';

import { isOptionalNumber } from '../../src/predicate/isOptionalNumber.js';

describe('isOptionalNumber()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalNumber(Math.PI)).toBeTruthy();
    expect(isOptionalNumber(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalNumber(null)).toBeFalsy();
    expect(isOptionalNumber('test')).toBeFalsy();
  });
});
