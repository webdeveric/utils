import { describe, it, expect } from 'vitest';

import { assertIsNumericValue } from '../../src/assertion/assertIsNumericValue.js';

describe('assertIsNumericValue()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNumericValue(false);
    }).toThrow();

    expect(() => {
      assertIsNumericValue('123');
    }).not.toThrow();
  });
});
