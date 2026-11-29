import { describe, it, expect } from 'vitest';

import { assertIsPropertyKey } from '../../src/assertion/assertIsPropertyKey.js';

describe('assertIsPropertyKey()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsPropertyKey(false);
    }).toThrow();

    expect(() => {
      assertIsPropertyKey('key');
    }).not.toThrow();
  });
});
