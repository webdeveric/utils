import { describe, it, expect } from 'vitest';

import { isNumericValueArray } from '../../src/predicate/isNumericValueArray.js';

describe('isNumericValueArray()', () => {
  it('Returns true for numeric strings', () => {
    expect(isNumericValueArray(['12345', Math.PI, BigInt(1)])).toBeTruthy();
  });

  it('Returns false for non-numeric strings', () => {
    expect(isNumericValueArray('abc')).toBeFalsy();
    expect(isNumericValueArray(['xyz'])).toBeFalsy();
  });
});
