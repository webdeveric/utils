import { describe, it, expect } from 'vitest';

import { assertIsObject } from '../../src/assertion/assertIsObject.js';

describe('assertIsObject()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsObject(null);
    }).toThrow();

    expect(() => {
      assertIsObject({});
    }).not.toThrow();
  });
});
