import { describe, it, expect } from 'vitest';

import { isString } from '../../src/predicate/isString.js';

describe('isString()', () => {
  it('Returns true for valid input', () => {
    expect(isString('test')).toBeTruthy();
    expect(isString(undefined)).toBeFalsy();
  });
});
