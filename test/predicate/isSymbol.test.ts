import { describe, it, expect } from 'vitest';

import { isSymbol } from '../../src/predicate/isSymbol.js';

describe('isSymbol()', () => {
  it('Returns true for valid input', () => {
    expect(isSymbol(Symbol.for('test'))).toBeTruthy();
    expect(isSymbol(1)).toBeFalsy();
  });
});
