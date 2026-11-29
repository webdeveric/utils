import { describe, it, expect } from 'vitest';

import { assertIsSymbol } from '../../src/assertion/assertIsSymbol.js';

describe('assertIsSymbol()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsSymbol(false);
    }).toThrow();

    expect(() => {
      assertIsSymbol(Symbol());
    }).not.toThrow();
  });
});
