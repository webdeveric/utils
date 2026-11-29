import { describe, it, expect } from 'vitest';

import { assertIsUndefinedArray } from '../../src/assertion/assertIsUndefinedArray.js';

describe('assertIsUndefinedArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsUndefinedArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsUndefinedArray([undefined]);
    }).not.toThrow();

    expect(() => {
      assertIsUndefinedArray(['test']);
    }).toThrow();
  });
});
