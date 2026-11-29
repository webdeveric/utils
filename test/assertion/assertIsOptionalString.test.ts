import { describe, it, expect } from 'vitest';

import { assertIsOptionalString } from '../../src/assertion/assertIsOptionalString.js';

describe('assertIsOptionalString()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsOptionalString(false);
    }).toThrow();

    expect(() => {
      assertIsOptionalString('test');
      assertIsOptionalString(undefined);
    }).not.toThrow();
  });
});
