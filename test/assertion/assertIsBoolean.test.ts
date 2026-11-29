import { describe, it, expect } from 'vitest';

import { assertIsBoolean } from '../../src/assertion/assertIsBoolean.js';

describe('assertIsBoolean()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsBoolean('test');
    }).toThrow();

    expect(() => {
      assertIsBoolean(true);
    }).not.toThrow();
  });
});
