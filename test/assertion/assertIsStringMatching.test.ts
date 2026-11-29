import { describe, it, expect } from 'vitest';

import { assertIsStringMatching } from '../../src/assertion/assertIsStringMatching.js';

describe('assertIsStringMatching()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsStringMatching('test', /^$/);
    }).toThrow();

    expect(() => {
      assertIsStringMatching('test', /^test$/);
    }).not.toThrow();
  });
});
