import { describe, it, expect } from 'vitest';

import { assertIsNumericString } from '../../src/assertion/assertIsNumericString.js';

describe('assertIsNumericString()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNumericString('abc123');
    }).toThrow();

    ['1234', '-123', '+123', '123.456'].forEach((input) => {
      expect(() => {
        assertIsNumericString(input);
      }).not.toThrow();
    });
  });
});
