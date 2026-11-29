import { describe, it, expect } from 'vitest';

import { isStringRecord } from '../../src/predicate/isStringRecord.js';

describe('isStringRecord()', () => {
  it('Returns true for valid inputs', () => {
    expect(
      isStringRecord({
        test: 'true',
        enabled: 'false',
      }),
    ).toBeTruthy();
  });

  it('Returns false for invalid inputs', () => {
    [-123, Infinity, Number.NaN, 'bad input', false, null, { pi: Math.PI }].forEach((input) => {
      expect(isStringRecord(input)).toBeFalsy();
    });
  });
});
