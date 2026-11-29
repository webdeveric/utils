import { describe, it, expect } from 'vitest';

import { assertIsUndefined } from '../../src/assertion/assertIsUndefined.js';

describe('assertIsUndefined()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsUndefined(false);
    }).toThrow();

    expect(() => {
      assertIsUndefined(undefined);
    }).not.toThrow();
  });
});
