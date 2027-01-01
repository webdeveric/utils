/* eslint-disable @typescript-eslint/no-explicit-any */

import { describe, expectTypeOf, it } from 'vitest';

import type { First, Last, Head, Tail, GetLength, IfLength, IfEmpty, IfArray, ItemOf } from '../../src/types/arrays.js';

describe('First', () => {
  it('returns the first element of an array', () => {
    expectTypeOf<First<[1, 2, 3]>>().toEqualTypeOf<1>();
  });

  it('Accepts readonly arrays', () => {
    expectTypeOf<First<readonly [1, 2, 3]>>().toEqualTypeOf<1>();
  });
});

describe('Last', () => {
  it('returns the last element of an array', () => {
    expectTypeOf<Last<[1, 2, 3]>>().toEqualTypeOf<3>();
  });

  it('Accepts readonly arrays', () => {
    expectTypeOf<Last<readonly [1, 2, 3]>>().toEqualTypeOf<3>();
  });
});

describe('Head', () => {
  it('returns all but the last element of an array', () => {
    expectTypeOf<Head<[1, 2, 3]>>().toEqualTypeOf<[1, 2]>();
  });

  it('Preserves readonly', () => {
    expectTypeOf<Head<readonly [1, 2, 3]>>().toEqualTypeOf<readonly [1, 2]>();
    expectTypeOf<Head<readonly number[]>>().toEqualTypeOf<readonly number[]>();
  });

  it('Falls back to an array of the element type', () => {
    expectTypeOf<Head<number[]>>().toEqualTypeOf<number[]>();
    expectTypeOf<Head<[]>>().toEqualTypeOf<never[]>();
    expectTypeOf<Head<[1, ...string[]]>>().toEqualTypeOf<(1 | string)[]>();
  });

  it('Returns a mutable array for any', () => {
    expectTypeOf<Head<any>>().toEqualTypeOf<any[]>();
    expectTypeOf<Head<any[]>>().toEqualTypeOf<any[]>();
  });

  it('Handles each member of a union', () => {
    expectTypeOf<Head<[1, 2] | readonly [3, 4]>>().toEqualTypeOf<[1] | readonly [3]>();
  });
});

describe('Tail', () => {
  it('returns all but the first element of an array', () => {
    expectTypeOf<Tail<[1, 2, 3]>>().toEqualTypeOf<[2, 3]>();
  });

  it('Preserves readonly', () => {
    expectTypeOf<Tail<readonly [1, 2, 3]>>().toEqualTypeOf<readonly [2, 3]>();
    expectTypeOf<Tail<readonly number[]>>().toEqualTypeOf<readonly number[]>();
  });

  it('Falls back to an array of the element type', () => {
    expectTypeOf<Tail<number[]>>().toEqualTypeOf<number[]>();
    expectTypeOf<Tail<[]>>().toEqualTypeOf<never[]>();
    expectTypeOf<Tail<readonly []>>().toEqualTypeOf<readonly never[]>();
  });

  it('Handles optional and rest elements', () => {
    expectTypeOf<Tail<[1?]>>().toEqualTypeOf<[]>();
    expectTypeOf<Tail<[1?, 2?]>>().toEqualTypeOf<[2?]>();
    expectTypeOf<Tail<readonly [1?, 2?]>>().toEqualTypeOf<readonly [2?]>();
    expectTypeOf<Tail<[1, 2?]>>().toEqualTypeOf<[2?]>();
    expectTypeOf<Tail<[1?, ...string[]]>>().toEqualTypeOf<string[]>();
    expectTypeOf<Tail<[1, ...string[]]>>().toEqualTypeOf<string[]>();
    expectTypeOf<Tail<[...string[], 1]>>().toEqualTypeOf<(string | 1)[]>();
    expectTypeOf<Tail<readonly [...string[], 1]>>().toEqualTypeOf<readonly (string | 1)[]>();
    expectTypeOf<Tail<[1, ...unknown[]]>>().toEqualTypeOf<unknown[]>();
    expectTypeOf<Tail<[1, ...any[]]>>().toEqualTypeOf<any[]>();
    expectTypeOf<Tail<[1, 2, ...unknown[]]>>().toEqualTypeOf<[2, ...unknown[]]>();
  });

  it('Handles optional parameters', () => {
    expectTypeOf<Tail<Parameters<(a?: number, b?: string) => void>>>().toEqualTypeOf<[b?: string]>();
    expectTypeOf<[5]>().not.toExtend<Tail<Parameters<(a?: number, b?: string) => void>>>();
  });

  it('Returns a mutable array for any', () => {
    expectTypeOf<Tail<any>>().toEqualTypeOf<any[]>();
    expectTypeOf<Tail<any[]>>().toEqualTypeOf<any[]>();
  });

  it('Handles each member of a union', () => {
    expectTypeOf<Tail<[1, 2] | readonly [3, 4]>>().toEqualTypeOf<[2] | readonly [4]>();
  });
});

describe('GetLength', () => {
  it('returns the length of an array', () => {
    expectTypeOf<GetLength<[1, 2, 3]>>().toEqualTypeOf<3>();
  });

  it('Accepts readonly arrays', () => {
    expectTypeOf<GetLength<readonly [1, 2, 3]>>().toEqualTypeOf<3>();
    expectTypeOf<GetLength<readonly number[]>>().toEqualTypeOf<number>();
  });
});

describe('IfLength', () => {
  it('returns the true type if the array length matches the specified length', () => {
    expectTypeOf<IfLength<[1, 2, 3], 3, 'yes', 'no'>>().toEqualTypeOf<'yes'>();
  });

  it('returns the false type if the array length does not match the specified length', () => {
    expectTypeOf<IfLength<[1, 2, 3], 2, 'yes', 'no'>>().toEqualTypeOf<'no'>();
  });

  it('Accepts readonly arrays', () => {
    expectTypeOf<IfLength<readonly [1, 2, 3], 3, 'yes', 'no'>>().toEqualTypeOf<'yes'>();
    expectTypeOf<IfLength<readonly [1, 2, 3], 2, 'yes', 'no'>>().toEqualTypeOf<'no'>();
  });
});

describe('IfEmpty', () => {
  it('returns the true type if the array is empty', () => {
    expectTypeOf<IfEmpty<[], 'yes', 'no'>>().toEqualTypeOf<'yes'>();
  });

  it('returns the false type if the array is not empty', () => {
    expectTypeOf<IfEmpty<[1, 2, 3], 'yes', 'no'>>().toEqualTypeOf<'no'>();
  });

  it('Accepts readonly arrays', () => {
    expectTypeOf<IfEmpty<readonly [], 'yes', 'no'>>().toEqualTypeOf<'yes'>();
    expectTypeOf<IfEmpty<readonly [1, 2, 3], 'yes', 'no'>>().toEqualTypeOf<'no'>();
  });
});

describe('IfArray', () => {
  it('returns the true type if the type is an array', () => {
    expectTypeOf<IfArray<string[], 'yes', 'no'>>().toEqualTypeOf<'yes'>();
  });

  it('returns the false type if the type is not an array', () => {
    expectTypeOf<IfArray<number, 'yes', 'no'>>().toEqualTypeOf<'no'>();
  });
});

describe('ItemOf', () => {
  it('Includes `undefined` when the array could be empty', () => {
    expectTypeOf<ItemOf<number[]>>().toEqualTypeOf<number | undefined>();
    expectTypeOf<ItemOf<[number?]>>().toEqualTypeOf<number | undefined>();
  });

  it('Excludes `undefined` when the array is not empty', () => {
    expectTypeOf<ItemOf<[1, 2, 3]>>().toEqualTypeOf<1 | 2 | 3>();
    expectTypeOf<ItemOf<[number, ...string[]]>>().toEqualTypeOf<number | string>();
  });

  it('Returns `undefined` for an empty array', () => {
    expectTypeOf<ItemOf<[]>>().toEqualTypeOf<undefined>();
    expectTypeOf<ItemOf<never[]>>().toEqualTypeOf<undefined>();
  });

  it('Accepts readonly arrays', () => {
    const options = [1, 2, 3] as const satisfies readonly number[];

    expectTypeOf<ItemOf<typeof options>>().toEqualTypeOf<1 | 2 | 3>();
    expectTypeOf<ItemOf<readonly [number, ...string[]]>>().toEqualTypeOf<number | string>();
  });
});
