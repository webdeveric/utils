import { describe, it, expect } from 'vitest';

import { assertIsLengthAware } from '../../src/assertion/assertIsLengthAware.js';

describe('assertIsLengthAware()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsLengthAware(false);
    }).toThrow();

    expect(() => {
      assertIsLengthAware([]);
    }).not.toThrow();
  });
});
