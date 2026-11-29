import { describe, it, expect } from 'vitest';

import { assertIsBigInt } from '../../src/assertion/assertIsBigInt.js';

describe('assertIsBigInt()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsBigInt(1);
    }).toThrow();

    expect(() => {
      assertIsBigInt(BigInt(1));
    }).not.toThrow();
  });

  it('Can provide a custom Error', () => {
    const error = new Error('testing');

    expect(() => {
      assertIsBigInt(1, error);
    }).toThrow(error);
  });
});
