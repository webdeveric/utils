import { describe, it, expect } from 'vitest';

import { assertIsOptionalBigInt } from '../../src/assertion/assertIsOptionalBigInt.js';

describe('assertIsOptionalBigInt()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsOptionalBigInt(false);
    }).toThrow();

    expect(() => {
      assertIsOptionalBigInt(BigInt(1));
      assertIsOptionalBigInt(undefined);
    }).not.toThrow();
  });
});
