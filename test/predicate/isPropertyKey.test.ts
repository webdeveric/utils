import { describe, it, expect } from 'vitest';

import { isPropertyKey } from '../../src/predicate/isPropertyKey.js';

describe('isPropertyKey()', () => {
  it('Returns true for valid input', () => {
    expect(isPropertyKey('string-key')).toBeTruthy();
    expect(isPropertyKey(123)).toBeTruthy();
    expect(isPropertyKey(Symbol('symbol-key'))).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isPropertyKey(false)).toBeFalsy();
    expect(isPropertyKey(null)).toBeFalsy();
    expect(isPropertyKey(undefined)).toBeFalsy();
    expect(isPropertyKey({})).toBeFalsy();
  });
});
