import { describe, it, expect } from 'vitest';

import { isBoolean } from '../../src/predicate/isBoolean.js';

describe('isBoolean()', () => {
  it('Returns true for valid input', () => {
    expect(isBoolean(true)).toBeTruthy();
    expect(isBoolean(undefined)).toBeFalsy();
  });
});
