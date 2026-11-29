import { describe, it, expect } from 'vitest';

import { oneOf } from '../../../src/predicate/factory/oneOf.js';

describe('oneOf()', () => {
  it('Returns a type predicate function', () => {
    const fn = oneOf('test', 123);

    expect(fn('test')).toBeTruthy();

    expect(fn(123)).toBeTruthy();

    expect(fn('bad input')).toBeFalsy();
  });

  it('Throws if no arguments are provided', () => {
    // @ts-expect-error testing no arguments
    expect(() => oneOf()).toThrow(TypeError);
  });

  it('Does not coerce types', () => {
    expect(oneOf(1)('1')).toBeFalsy();

    expect(oneOf(0)('')).toBeFalsy();

    expect(oneOf(0)(false)).toBeFalsy();

    expect(oneOf(null)(undefined)).toBeFalsy();

    expect(oneOf(null)(null)).toBeTruthy();

    expect(oneOf(undefined)(undefined)).toBeTruthy();
  });

  it('Treats +0 and -0 as equal', () => {
    expect(oneOf(0)(-0)).toBeTruthy();

    expect(oneOf(-0)(0)).toBeTruthy();
  });

  it('Matches NaN (SameValueZero)', () => {
    expect(oneOf(Number.NaN)(Number.NaN)).toBeTruthy();

    expect(oneOf(1)(Number.NaN)).toBeFalsy();
  });

  it('Compares objects by reference', () => {
    const now = new Date();

    const fn = oneOf(now);

    expect(fn(now)).toBeTruthy();

    expect(fn(new Date(now.getTime()))).toBeFalsy();
  });
});
