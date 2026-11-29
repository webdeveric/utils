import { describe, it, expect } from 'vitest';

import { isNumber } from '../../src/predicate/isNumber.js';

describe('isNumber()', () => {
  it('Returns true for valid input', () => {
    expect(isNumber(Math.PI)).toBeTruthy();
    expect(isNumber(undefined)).toBeFalsy();
  });
});
