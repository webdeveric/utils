import { describe, it, expect } from 'vitest';

import { assertIsStringWithLength } from '../../src/assertion/assertIsStringWithLength.js';

describe('assertIsStringWithLength()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsStringWithLength('');
    }).toThrow();

    expect(() => {
      assertIsStringWithLength('test');
    }).not.toThrow();
  });
});
