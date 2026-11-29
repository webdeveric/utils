import { describe, it, expect } from 'vitest';

import { assertIsOptionalBoolean } from '../../src/assertion/assertIsOptionalBoolean.js';

describe('assertIsOptionalBoolean()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsOptionalBoolean('test');
    }).toThrow();

    expect(() => {
      assertIsOptionalBoolean(true);
      assertIsOptionalBoolean(undefined);
    }).not.toThrow();
  });
});
