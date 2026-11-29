import { describe, it, expect } from 'vitest';

import { isStringArray } from '../../src/predicate/isStringArray.js';

describe('isStringArray()', () => {
  it('Returns true for valid input', () => {
    expect(isStringArray([])).toBeTruthy();
    expect(isStringArray(['test'])).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isStringArray([1])).toBeFalsy();
  });
});
