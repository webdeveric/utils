import { describe, it, expect } from 'vitest';

import { isDigitsString } from '../../src/predicate/isDigitsString.js';

describe('isDigitsString()', () => {
  it('Returns true for valid input', () => {
    expect(isDigitsString('12345')).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isDigitsString('3.14')).toBeFalsy();
    expect(isDigitsString('-12345')).toBeFalsy();
    expect(isDigitsString('+12345')).toBeFalsy();
    expect(isDigitsString(['xyz'])).toBeFalsy();
  });
});
