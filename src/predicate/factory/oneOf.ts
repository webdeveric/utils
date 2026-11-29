import type { NonEmptyArray } from '../../types/arrays.js';
import type { TypePredicateFn } from '../../types/functions.js';

/**
 * Create a type predicate function that passes if `input` is one of the given `values`.
 *
 * Values are compared using [SameValueZero](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness#same-value-zero_equality)
 * (like `Array.prototype.includes()`), so `NaN` matches `NaN` and `0` matches `-0`.
 *
 * @example
 * ```ts
 * const isPrimary = oneOf('red', 'green', 'blue');
 * isPrimary('red'); // true
 * isPrimary('yellow'); // false
 * ```
 */
export const oneOf = <const Values extends NonEmptyArray<unknown>>(
  ...values: Values
): TypePredicateFn<Values[number]> => {
  if (!values.length) {
    throw new TypeError('Values not provided');
  }

  return (input: unknown): input is Values[number] => values.includes(input);
};
