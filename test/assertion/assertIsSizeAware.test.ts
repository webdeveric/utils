import { describe, it, expect } from 'vitest';

import { assertIsSizeAware } from '../../src/assertion/assertIsSizeAware.js';

describe('assertIsSizeAware()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsSizeAware(false);
    }).toThrow();

    expect(() => {
      assertIsSizeAware(new Set());
    }).not.toThrow();
  });
});
