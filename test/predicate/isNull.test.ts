import { describe, it, expect } from 'vitest';

import { isNull } from '../../src/predicate/isNull.js';

describe('isNull()', () => {
  it('Returns true for valid input', () => {
    expect(isNull(null)).toBeTruthy();
    expect(isNull(1)).toBeFalsy();
  });
});
