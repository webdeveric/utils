import { describe, it, expect } from 'vitest';

import { assertIsOptionalNumber } from '../../src/assertion/assertIsOptionalNumber.js';

describe('assertIsOptionalNumber()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsOptionalNumber('test');
    }).toThrow();

    expect(() => {
      assertIsOptionalNumber(1);
      assertIsOptionalNumber(undefined);
    }).not.toThrow();
  });
});
