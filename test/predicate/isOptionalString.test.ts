import { describe, it, expect } from 'vitest';

import { isOptionalString } from '../../src/predicate/isOptionalString.js';

describe('isOptionalString()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalString('test')).toBeTruthy();
    expect(isOptionalString(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalString(null)).toBeFalsy();
    expect(isOptionalString(123)).toBeFalsy();
  });
});
