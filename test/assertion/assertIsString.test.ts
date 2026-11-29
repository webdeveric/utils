import { describe, it, expect } from 'vitest';

import { assertIsString } from '../../src/assertion/assertIsString.js';

describe('assertIsString()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsString(false);
    }).toThrow();

    expect(() => {
      assertIsString('test');
    }).not.toThrow();
  });
});
