import { describe, it, expect } from 'vitest';

import { assertIsStringArray } from '../../src/assertion/assertIsStringArray.js';

describe('assertIsStringArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsStringArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsStringArray(['test']);
    }).not.toThrow();

    expect(() => {
      assertIsStringArray([123]);
    }).toThrow();
  });
});
