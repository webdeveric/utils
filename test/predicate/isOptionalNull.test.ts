import { describe, it, expect } from 'vitest';

import { isOptionalNull } from '../../src/predicate/isOptionalNull.js';

describe('isOptionalNull()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalNull(null)).toBeTruthy();
    expect(isOptionalNull(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalNull(true)).toBeFalsy();
    expect(isOptionalNull('test')).toBeFalsy();
  });
});
