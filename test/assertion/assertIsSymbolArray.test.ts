import { describe, it, expect } from 'vitest';

import { assertIsSymbolArray } from '../../src/assertion/assertIsSymbolArray.js';

describe('assertIsSymbolArray()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsSymbolArray([]);
    }).not.toThrow();

    expect(() => {
      assertIsSymbolArray([Symbol('test')]);
    }).not.toThrow();

    expect(() => {
      assertIsSymbolArray(['test']);
    }).toThrow();
  });
});
