import { describe, it, expect } from 'vitest';

import { isUndefined } from '../../src/predicate/isUndefined.js';

describe('isUndefined()', () => {
  it('Returns true for valid input', () => {
    expect(isUndefined(undefined)).toBeTruthy();
    expect(isUndefined(1)).toBeFalsy();
  });
});
