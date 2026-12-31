import { randomInt } from './randomInt.js';

import type { NonEmptyArray } from './types/arrays.js';

export function getRandomItem<Input extends Type[] | [], Type = Input[number]>(
  input: Input,
): Type | (Input extends NonEmptyArray<unknown> ? never : undefined);

/**
 * Get a random item from `input`.
 *
 * @example
 * ```ts
 * getRandomItem([1, 2, 3]); // 1, 2, or 3
 * getRandomItem([1]); // 1
 * getRandomItem([]); // undefined
 * ```
 */
export function getRandomItem<Type>(input: Type[]): Type | undefined {
  switch (input.length) {
    case 0:
      return;
    case 1:
      return input[0];
    default:
      return input[randomInt(0, input.length)];
  }
}
