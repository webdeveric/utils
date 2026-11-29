import { describe, it, expect } from 'vitest';

import { isNullArray } from '../../src/predicate/isNullArray.js';

describe('isNullArray()', () => {
  it('Returns true for valid input', () => {
    expect(isNullArray([])).toBeTruthy();
    expect(isNullArray([null])).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isNullArray(['test'])).toBeFalsy();
  });
});
