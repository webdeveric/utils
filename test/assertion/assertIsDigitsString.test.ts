import { describe, it, expect } from 'vitest';

import { assertIsDigitsString } from '../../src/assertion/assertIsDigitsString.js';

describe('assertIsDigitsString()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsDigitsString('123456');
    }).not.toThrow();

    [123, '-123', '+123', '123.456'].forEach((input) => {
      expect(() => {
        assertIsDigitsString(input);
      }).toThrow();
    });
  });
});
