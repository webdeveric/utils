import { describe, it, expect } from 'vitest';

import { isFunction } from '../../src/predicate/isFunction.js';

describe('isFunction()', () => {
  it('Returns true for valid input', () => {
    expect(isFunction(() => {})).toBeTruthy();
    expect(isFunction(function () {})).toBeTruthy();
    expect(isFunction(Object.values)).toBeTruthy();
    expect(isFunction(null)).toBeFalsy();
  });
});
