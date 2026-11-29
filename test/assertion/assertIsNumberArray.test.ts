import { describe, it, expect } from 'vitest';

import { assertIsNumberArray } from '../../src/assertion/assertIsNumberArray.js';

describe('assertIsNumberArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNumberArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsNumberArray([123]);
    }).not.toThrow();

    expect(() => {
      assertIsNumberArray(['test']);
    }).toThrow();
  });
});
