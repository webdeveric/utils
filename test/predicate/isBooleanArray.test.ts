import { describe, it, expect } from 'vitest';

import { isBooleanArray } from '../../src/predicate/isBooleanArray.js';

describe('isBooleanArray()', () => {
  it('Returns true for valid input', () => {
    expect(isBooleanArray([])).toBeTruthy();
    expect(isBooleanArray([true, false])).toBeTruthy();
  });

  it('Returns true false invalid input', () => {
    expect(isBooleanArray(['test'])).toBeFalsy();
  });
});
