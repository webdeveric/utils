import { describe, it, expect } from 'vitest';

import { assertIsStringRecord } from '../../src/assertion/assertIsStringRecord.js';

describe('assertIsStringRecord()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsStringRecord(false);
    }).toThrow();

    expect(() => {
      assertIsStringRecord({
        test: 'test',
      });
    }).not.toThrow();
  });
});
