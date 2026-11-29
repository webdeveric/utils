import { describe, it, expect } from 'vitest';

import { assertIsFunction } from '../../src/assertion/assertIsFunction.js';

describe('assertIsFunction()', () => {
  it('Throws when input is invalid', () => {
    expect(() => {
      assertIsFunction(null);
    }).toThrow();

    expect(() => {
      assertIsFunction(() => {});
      assertIsFunction(function () {});
    }).not.toThrow();
  });
});
