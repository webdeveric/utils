import { describe, it, expect } from 'vitest';

import { assertIsNumber } from '../../src/assertion/assertIsNumber.js';

describe('assertIsNumber()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNumber('abc');
    }).toThrow();

    expect(() => {
      assertIsNumber(Number.NaN);
    }).toThrow();

    expect(() => {
      assertIsNumber(1);
    }).not.toThrow();
  });
});
