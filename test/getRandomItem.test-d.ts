import { describe, expectTypeOf, it } from 'vitest';

import { getRandomItem } from '../src/getRandomItem.js';

describe('getRandomItem()', () => {
  it('Returns a random item from an array', () => {
    const data: number[] = [1, 2, 3];

    const randomItem = getRandomItem(data);

    expectTypeOf<typeof randomItem>().toEqualTypeOf<number | undefined>();
  });

  it('Returns a random item from a const array (tuple)', () => {
    const data = [1, 2, 3] as const satisfies number[];

    const randomItem = getRandomItem(data);

    expectTypeOf<typeof randomItem>().toEqualTypeOf<1 | 2 | 3>();
  });

  it('Returns `undefined` from an empty array', () => {
    const data: never[] = [];

    const randomItem = getRandomItem(data);

    expectTypeOf<typeof randomItem>().toEqualTypeOf<undefined>();
  });

  it('Returns `any` from an empty `any[]` array', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any[] = [];

    const randomItem = getRandomItem(data);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expectTypeOf<typeof randomItem>().toEqualTypeOf<any>();
  });

  it('Returns `undefined` from an untyped array', () => {
    const randomItem = getRandomItem([]);

    expectTypeOf<typeof randomItem>().toEqualTypeOf<undefined>();
  });

  it('Returns `T | undefined` from an untyped array', () => {
    const data = ['a', 'b', 'c', 1, 2, 3];

    const randomItem = getRandomItem(data);

    expectTypeOf<typeof randomItem>().toEqualTypeOf<string | number | undefined>();
  });

  it('Returns `T` from a non-empty array literal', () => {
    const randomNumber = getRandomItem([1, 2, 3]);
    const randomMixed = getRandomItem(['a', 1]);

    expectTypeOf<typeof randomNumber>().toEqualTypeOf<number>();
    expectTypeOf<typeof randomMixed>().toEqualTypeOf<string | number>();
  });

  it('Accepts a union of array types', () => {
    const data = [1, 2, 3] as number[] | string[];

    const randomItem = getRandomItem(data);

    expectTypeOf<typeof randomItem>().toEqualTypeOf<string | number | undefined>();
  });

  it('Returns `any` from `any` input', () => {
    const randomItem = getRandomItem(JSON.parse('[1]'));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expectTypeOf<typeof randomItem>().toEqualTypeOf<any>();
  });

  it('Infers the item type when passed as a callback', () => {
    const lists: number[][] = [[1], [2]];
    const nonEmptyLists: [number, ...number[]][] = [[1], [2]];

    // This relies on `getRandomItem` having a single overload. TypeScript cannot infer `Input` from
    // the list type when a function with multiple overloads is passed as a value.
    const picks = lists.map(getRandomItem);
    const nonEmptyPicks = nonEmptyLists.map(getRandomItem);

    expectTypeOf<typeof picks>().toEqualTypeOf<(number | undefined)[]>();
    expectTypeOf<typeof nonEmptyPicks>().toEqualTypeOf<number[]>();
  });
});
