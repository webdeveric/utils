import { describe, it, expect } from 'vitest';

import { assertIsOptionalSymbol } from '../../src/assertion/assertIsOptionalSymbol.js';

describe('assertIsOptionalSymbol()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsOptionalSymbol(false);
    }).toThrow();

    expect(() => {
      assertIsOptionalSymbol(Symbol());
      assertIsOptionalSymbol(undefined);
    }).not.toThrow();
  });
});
