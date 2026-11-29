import { describe, it, expect } from 'vitest';

import { assertIsNull } from '../../src/assertion/assertIsNull.js';

describe('assertIsNull()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNull(false);
    }).toThrow();

    expect(() => {
      assertIsNull(null);
    }).not.toThrow();
  });
});
