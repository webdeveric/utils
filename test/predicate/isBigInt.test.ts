import { describe, it, expect } from 'vitest';

import { isBigInt } from '../../src/predicate/isBigInt.js';

describe('isBigInt()', () => {
  it('Returns true for valid input', () => {
    expect(isBigInt(BigInt(1))).toBeTruthy();
    expect(isBigInt(undefined)).toBeFalsy();
  });
});
