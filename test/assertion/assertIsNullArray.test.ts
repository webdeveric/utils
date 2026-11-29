import { describe, it, expect } from 'vitest';

import { assertIsNullArray } from '../../src/assertion/assertIsNullArray.js';

describe('assertIsNullArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNullArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsNullArray([null]);
    }).not.toThrow();

    expect(() => {
      assertIsNullArray(['test']);
    }).toThrow();
  });
});
