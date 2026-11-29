import { describe, it, expect } from 'vitest';

import { isStringWithLength } from '../../src/predicate/isStringWithLength.js';

describe('isStringWithLength()', () => {
  it('Returns true for valid input', () => {
    expect(isStringWithLength('test')).toBeTruthy();
    expect(isStringWithLength('')).toBeFalsy();
    expect(isStringWithLength(null)).toBeFalsy();
  });
});
