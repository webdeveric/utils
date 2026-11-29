import { describe, it, expect } from 'vitest';

import { assertIsBooleanArray } from '../../src/assertion/assertIsBooleanArray.js';

describe('assertIsBooleanArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsBooleanArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsBooleanArray([true, false]);
    }).not.toThrow();

    expect(() => {
      assertIsBooleanArray(['test']);
    }).toThrow();
  });
});
