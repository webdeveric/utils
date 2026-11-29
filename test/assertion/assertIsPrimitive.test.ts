import { describe, it, expect } from 'vitest';

import { assertIsPrimitive } from '../../src/assertion/assertIsPrimitive.js';

describe('assertIsPrimitive()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsPrimitive({});
    }).toThrow();

    expect(() => {
      assertIsPrimitive(null);
    }).not.toThrow();
  });
});
