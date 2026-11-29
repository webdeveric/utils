import { describe, it, expect } from 'vitest';

import { isBigIntArray } from '../../src/predicate/isBigIntArray.js';

describe('isBigIntArray()', () => {
  it('Returns true for valid input', () => {
    expect(isBigIntArray([])).toBeTruthy();
    expect(isBigIntArray([BigInt(1)])).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isBigIntArray(['test'])).toBeFalsy();
  });
});
