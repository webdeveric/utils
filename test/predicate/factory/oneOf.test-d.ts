import { describe, expectTypeOf, it } from 'vitest';

import { oneOf } from '../../../src/predicate/factory/oneOf.js';

import type { TypePredicateFn } from '../../../src/types/functions.js';

describe('oneOf()', () => {
  it('Returns a type predicate function', () => {
    const fn = oneOf(1);

    expectTypeOf(fn).toBeFunction();
    expectTypeOf(fn).parameter(0).toEqualTypeOf<unknown>();
  });

  it('Narrows to a union of the given values', () => {
    expectTypeOf(oneOf('red', 'green', 'blue')).toEqualTypeOf<TypePredicateFn<'red' | 'green' | 'blue'>>();

    expectTypeOf(oneOf(1, 'a', true, null, undefined)).toEqualTypeOf<
      TypePredicateFn<1 | 'a' | true | null | undefined>
    >();

    const value: unknown = 'red';

    if (oneOf('red', 'green')(value)) {
      expectTypeOf(value).toEqualTypeOf<'red' | 'green'>();
    }
  });

  it('Requires at least one value', () => {
    // @ts-expect-error testing no arguments
    expectTypeOf(oneOf).toBeCallableWith();
  });

  it('Supports many values without excessive type instantiation depth', () => {
    // prettier-ignore
    const fn = oneOf(
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
      20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
      40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
      60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
      80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99,
    );

    // prettier-ignore
    expectTypeOf(fn).toEqualTypeOf<TypePredicateFn<
      0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19
      | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39
      | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59
      | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79
      | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99
    >>();
  });
});
