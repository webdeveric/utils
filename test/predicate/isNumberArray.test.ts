import { describe, it, expect } from 'vitest';

import { isNumberArray } from '../../src/predicate/isNumberArray.js';

describe('isNumberArray()', () => {
  it('Returns true for valid input', () => {
    expect(isNumberArray([])).toBeTruthy();
    expect(isNumberArray([Math.PI])).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isNumberArray(['test'])).toBeFalsy();
  });
});
