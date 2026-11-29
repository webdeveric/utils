import { describe, it, expect } from 'vitest';

import { isOptionalISODateString } from '../../src/predicate/isOptionalISODateString.js';

describe('isOptionalISODateString()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalISODateString(new Date().toISOString())).toBeTruthy();
    expect(isOptionalISODateString(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalISODateString(123)).toBeFalsy();
  });
});
