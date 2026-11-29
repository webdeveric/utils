import { describe, it, expect } from 'vitest';

import { isIntString } from '../../src/predicate/isIntString.js';

describe('isIntString()', () => {
  it('Returns true for valid input', () => {
    expect(isIntString('12345')).toBeTruthy();
    expect(isIntString('-12345')).toBeTruthy();
    expect(isIntString('+12345')).toBeTruthy();
  });

  it('Returns false for invalid input', () => {
    expect(isIntString('3.14')).toBeFalsy();
    expect(isIntString(['xyz'])).toBeFalsy();
  });
});
