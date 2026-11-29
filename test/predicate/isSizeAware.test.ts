import { describe, it, expect } from 'vitest';

import { isSizeAware } from '../../src/predicate/isSizeAware.js';

describe('isSizeAware()', () => {
  it('Returns true for valid inputs', () => {
    expect(isSizeAware(new Set())).toBeTruthy();
    expect(isSizeAware({ size: 1 })).toBeTruthy();
  });

  it('Returns false for invalid inputs', () => {
    [-123, Infinity, Number.NaN, 'bad input', false, null, { pi: Math.PI }].forEach((input) => {
      expect(isSizeAware(input)).toBeFalsy();
    });
  });
});
