import { describe, it, expect } from 'vitest';

import { assertIsIntString } from '../../src/assertion/assertIsIntString.js';

describe('assertIsIntString()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsIntString('abc123');
    }).toThrow();

    expect(() => {
      assertIsIntString('123456');
    }).not.toThrow();
  });
});
