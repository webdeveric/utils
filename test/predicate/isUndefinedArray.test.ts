import { describe, it, expect } from 'vitest';

import { isUndefinedArray } from '../../src/predicate/isUndefinedArray.js';

describe('isUndefinedArray()', () => {
  it('Returns true for valid input', () => {
    expect(isUndefinedArray([])).toBeTruthy();
    expect(isUndefinedArray([undefined])).toBeTruthy();
  });

  it('Returns true false invalid input', () => {
    expect(isUndefinedArray(['test'])).toBeFalsy();
  });
});
