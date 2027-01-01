import type { Primitive } from './common.js';
import type { Equals, IsAny } from './utils.js';

/**
 * The property key that holds a type's brand. It only exists at the type level.
 *
 * @internal
 */
export declare const brand: unique symbol;

/**
 * The marker that makes a branded type distinct. `Id` identifies the brand.
 *
 * Use `Branded` to apply it to a type.
 *
 * @example
 * ```ts
 * type UserId = string & Brand<'UserId'>; // Same as `Branded<string, 'UserId'>`
 * ```
 */
export type Brand<Id> = {
  [brand]: Id;
};

/**
 * Brand a type so that it is not interchangeable with other types that have the same structure.
 *
 * A branded value can be used where `Type` is expected, but a plain `Type` cannot be used where the branded type is expected.
 *
 * @example
 * ```ts
 * type UserId = Branded<string, 'UserId'>;
 * type OrderId = Branded<string, 'OrderId'>;
 *
 * declare const userId: UserId;
 *
 * const value: string = userId; // OK
 * const orderId: OrderId = userId; // Type error
 * ```
 */
export type Branded<Type, Id> = Type & Brand<Id>;

/**
 * Remove the brand property from an object type. Types without the property (and `any`) are returned unchanged.
 *
 * @internal
 */
export type OmitBrand<Type> =
  IsAny<Type> extends true
    ? Type
    : typeof brand extends keyof Type
      ? { [Property in keyof Type as Exclude<Property, typeof brand>]: Type[Property] }
      : Type;

/**
 * Remove the brand from a type. Types that are not branded are returned unchanged.
 *
 * This does not remove brands from nested properties. Use `RemoveBranding` for that.
 *
 * @example
 * ```ts
 * type UserId = Branded<string, 'UserId'>;
 *
 * type Id = Unbranded<UserId>; // string
 * ```
 */
export type Unbranded<Type> =
  Type extends Brand<infer Id>
    ? Type extends Branded<infer Inner, Id>
      ? // `Inner` is `unknown` when nothing but the brand is left, such as `Branded<{}, Id>`.
        // `Inner` still has the brand when `Type` is not an intersection, such as a flattened type or an interface.
        OmitBrand<unknown extends Inner ? Type : Inner>
      : Type
    : OmitBrand<Type>;

/**
 * Remove brands from the properties of a type, but not from the type itself.
 *
 * @internal
 */
export type RemoveNestedBranding<Type> = unknown extends Type
  ? Type
  : Type extends Primitive | Function
    ? Type
    : // Only stop on the exact built-in types, since subtypes can have their own branded properties.
      true extends Equals<Type, Date> | Equals<Type, Error> | Equals<Type, RegExp>
      ? Type
      : {
          [Property in keyof Type]: RemoveBranding<Type[Property]>;
        };

/**
 * Recursively remove brands from a type and its properties.
 *
 * Functions, `Date`, `Error`, and `RegExp` lose their own brand but are not recursed into.
 * Types that extend `Date`, `Error`, or `RegExp` are recursed into, but functions with extra properties are not,
 * since mapping over a function type would remove its call signatures.
 *
 * @example
 * ```ts
 * type User = Branded<{ id: Branded<number, 'UserId'>; name: string }, 'User'>;
 *
 * type PlainUser = RemoveBranding<User>; // { id: number; name: string }
 * ```
 */
export type RemoveBranding<Type> = RemoveNestedBranding<Unbranded<Type>>;
