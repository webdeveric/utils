import { describe, it, expect } from 'vitest';

import { assertExhaustive } from '../../src/assertion/assertExhaustive.js';

describe('assertExhaustive()', () => {
  it('Always throws', () => {
    expect(() => {
      assertExhaustive('test' as never);
    }).toThrow();
  });
});
