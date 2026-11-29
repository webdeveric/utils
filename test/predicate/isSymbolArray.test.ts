import { describe, it, expect } from 'vitest';

import { isSymbolArray } from '../../src/predicate/isSymbolArray.js';

describe('isSymbolArray()', () => {
  it('Returns true for valid input', () => {
    expect(isSymbolArray([])).toBeTruthy();
    expect(isSymbolArray([Symbol('test')])).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isSymbolArray(['test'])).toBeFalsy();
  });
});
