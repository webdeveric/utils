import { describe, it, expect } from 'vitest';

import { isOptionalSymbol } from '../../src/predicate/isOptionalSymbol.js';

describe('isOptionalSymbol()', () => {
  it('Returns true for valid input', () => {
    expect(isOptionalSymbol(Symbol())).toBeTruthy();
    expect(isOptionalSymbol(undefined)).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isOptionalSymbol(null)).toBeFalsy();
    expect(isOptionalSymbol('test')).toBeFalsy();
  });
});
