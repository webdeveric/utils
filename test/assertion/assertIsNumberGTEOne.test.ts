import { describe, it, expect } from 'vitest';

import { assertIsNumberGTEOne } from '../../src/assertion/assertIsNumberGTEOne.js';

describe('assertIsNumberGTEOne()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsNumberGTEOne(0);
    }).toThrow();

    expect(() => {
      assertIsNumberGTEOne(1);
    }).not.toThrow();
  });
});
