import { describe, it, expect } from 'vitest';

import { isOptionalBoolean } from '../../src/predicate/isOptionalBoolean.js';

describe('isOptionalBoolean()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalBoolean(true)).toBeTruthy();
    expect(isOptionalBoolean(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalBoolean(null)).toBeFalsy();
    expect(isOptionalBoolean('test')).toBeFalsy();
  });
});
