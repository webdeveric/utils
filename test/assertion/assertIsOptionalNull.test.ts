import { describe, it, expect } from 'vitest';

import { assertIsOptionalNull } from '../../src/assertion/assertIsOptionalNull.js';

describe('assertIsOptionalNull()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsOptionalNull(false);
    }).toThrow();

    expect(() => {
      assertIsOptionalNull(null);
      assertIsOptionalNull(undefined);
    }).not.toThrow();
  });
});
