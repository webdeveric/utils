/* eslint-disable @typescript-eslint/no-explicit-any */

import type { IfAny } from './utils.js';

export type First<T extends readonly unknown[]> = T extends readonly [infer Data, ...unknown[]] ? Data : never;

export type Last<T extends readonly unknown[]> = T extends readonly [...unknown[], infer L] ? L : never;

/**
 * Get all but the last element of `T`. The result is readonly when `T` is readonly.
 * Falls back to an array of the element type when the last element cannot be separated.
 * Returns `any[]` when `T` is `any`.
 */
export type Head<T extends readonly unknown[]> = IfAny<
  T,
  any[],
  T extends unknown[]
    ? T extends [...infer Data, unknown]
      ? Data
      : T[number][]
    : T extends readonly [...infer Data, unknown]
      ? Readonly<Data>
      : readonly T[number][]
>;

/**
 * Get all but the first element of `T`. The result is readonly when `T` is readonly.
 * Falls back to an array of the element type when the first element cannot be separated.
 * Returns `any[]` when `T` is `any`.
 */
export type Tail<T extends readonly unknown[]> = IfAny<
  T,
  any[],
  T extends unknown[]
    ? T extends [unknown?, ...infer Data]
      ? // `Data` is `unknown[]` when `T` has no leading element, such as `[]` or `[...string[], number]`.
        unknown[] extends Data
        ? T[number][]
        : Data
      : T[number][]
    : T extends readonly [unknown?, ...infer Data]
      ? unknown[] extends Data
        ? readonly T[number][]
        : Readonly<Data>
      : readonly T[number][]
>;

export type GetLength<A extends readonly unknown[]> = A extends { readonly length: infer L } ? L : never;

export type IfLength<A extends readonly unknown[], L extends number, T, F> = GetLength<A> extends L ? T : F;

export type IfEmpty<A extends readonly unknown[], T, F> = GetLength<A> extends 0 ? T : F;

/**
 * Check if `Type` is an array (excluding tuples).
 */
export type IfArray<Type, T, F> = Type extends readonly unknown[] ? (number extends Type['length'] ? T : F) : F;

export type IsArray<Type> = IfArray<Type, true, false>;

export type NonEmptyArray<Type> = [Type, ...Type[]];

// Arrays and tuples both extends readonly arrays, so we can use the same type guard.
export type IfArrayLike<Type, T, F> = Type extends readonly unknown[] ? T : F;

export type IsArrayLike<Type> = IfArrayLike<Type, true, false>;

/**
 * Get the type of a single item from `Input`, including `undefined` when `Input` could be empty.
 */
export type ItemOf<Input extends readonly unknown[]> = Input extends readonly [unknown, ...unknown[]]
  ? Input[number]
  : Input[number] | undefined;
