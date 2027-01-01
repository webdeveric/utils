/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-empty-object-type */

import { describe, expectTypeOf, it } from 'vitest';

import type { Brand, brand, Branded, RemoveBranding, Unbranded } from '../../src/types/branded.js';
import type { Pretty } from '../../src/types/utils.js';

describe('Brand', () => {
  it('should store the id under the brand key', () => {
    expectTypeOf<keyof Brand<'Test'>>().toEqualTypeOf<typeof brand>();
    expectTypeOf<Brand<'Test'>[typeof brand]>().toEqualTypeOf<'Test'>();
  });

  it('should not be assignable to a brand with a different id', () => {
    expectTypeOf<Brand<'A'>>().toExtend<Brand<'A'>>();
    expectTypeOf<Brand<'A'>>().not.toExtend<Brand<'B'>>();
  });
});

describe('Branded', () => {
  type UserId = Branded<string, 'UserId'>;
  type OrderId = Branded<string, 'OrderId'>;

  it('should be the type intersected with its brand', () => {
    expectTypeOf<UserId>().toEqualTypeOf<string & Brand<'UserId'>>();
  });

  it('should be assignable to the original type', () => {
    expectTypeOf<UserId>().toExtend<string>();
    expectTypeOf<Branded<{ a: string }, 'Test'>>().toExtend<{ a: string }>();
  });

  it('should not accept the original type', () => {
    expectTypeOf<string>().not.toExtend<UserId>();
    expectTypeOf<{ a: string }>().not.toExtend<Branded<{ a: string }, 'Test'>>();
  });

  it('should not be assignable to a type with a different brand', () => {
    expectTypeOf<UserId>().not.toExtend<OrderId>();
    expectTypeOf<OrderId>().not.toExtend<UserId>();
  });

  it('should not be assignable to a different type with the same brand', () => {
    expectTypeOf<Branded<string, 'Id'>>().not.toExtend<Branded<number, 'Id'>>();
  });

  it('should preserve the properties of the original type', () => {
    expectTypeOf<Branded<{ a: string; b?: number }, 'Test'>['a']>().toEqualTypeOf<string>();
    expectTypeOf<Branded<{ a: string; b?: number }, 'Test'>['b']>().toEqualTypeOf<number | undefined>();
  });
});

describe('Unbranded', () => {
  it('should return the original primitive type', () => {
    expectTypeOf<Unbranded<Branded<string, 'Test'>>>().toEqualTypeOf<string>();
    expectTypeOf<Unbranded<Branded<number, 'Test'>>>().toEqualTypeOf<number>();
    expectTypeOf<Unbranded<Branded<boolean, 'Test'>>>().toEqualTypeOf<boolean>();
  });

  it('should preserve literals and unions', () => {
    expectTypeOf<Unbranded<Branded<'x', 'Test'>>>().toEqualTypeOf<'x'>();
    expectTypeOf<Unbranded<Branded<string | number, 'Test'>>>().toEqualTypeOf<string | number>();
  });

  it('should handle a union of differently branded types', () => {
    expectTypeOf<Unbranded<Branded<string, 'A'> | Branded<number, 'B'>>>().toEqualTypeOf<string | number>();
  });

  it('should return the original object type', () => {
    expectTypeOf<Unbranded<Branded<{ a: 1; b?: 2 }, 'Test'>>>().toEqualTypeOf<{ a: 1; b?: 2 }>();
    expectTypeOf<Unbranded<Branded<string[], 'Test'>>>().toEqualTypeOf<string[]>();
    expectTypeOf<Unbranded<Branded<() => void, 'Test'>>>().toEqualTypeOf<() => void>();
  });

  it('should remove the brand from flattened types', () => {
    expectTypeOf<Unbranded<Pretty<Branded<{ a: 1; readonly b?: 2 }, 'Test'>>>>().toEqualTypeOf<{
      a: 1;
      readonly b?: 2;
    }>();
  });

  it('should remove the brand from mapped types', () => {
    expectTypeOf<Unbranded<Readonly<Branded<{ a: 1 }, 'Test'>>>>().toEqualTypeOf<{ readonly a: 1 }>();
    expectTypeOf<Unbranded<Partial<Branded<{ a: 1 }, 'Test'>>>>().toEqualTypeOf<{ a?: 1 }>();
  });

  it('should remove the brand from interfaces that extend `Brand`', () => {
    interface Example extends Brand<'Example'> {
      a: 1;
    }

    expectTypeOf<Unbranded<Example>>().toEqualTypeOf<{ a: 1 }>();
  });

  it('should return an empty object type when only the brand is left', () => {
    expectTypeOf<Unbranded<Branded<{}, 'Test'>>>().toEqualTypeOf<{}>();
    expectTypeOf<Unbranded<Brand<'Test'>>>().toEqualTypeOf<{}>();
    expectTypeOf<Unbranded<Pretty<Branded<{}, 'Test'>>>>().toEqualTypeOf<{}>();
    expectTypeOf<null>().not.toExtend<Unbranded<Branded<{}, 'Test'>>>();
  });

  it('should not change types that are not branded', () => {
    expectTypeOf<Unbranded<Record<PropertyKey, string>>>().toEqualTypeOf<Record<PropertyKey, string>>();
    expectTypeOf<Unbranded<any>>().toBeAny();
    expectTypeOf<Unbranded<string>>().toEqualTypeOf<string>();
    expectTypeOf<Unbranded<{ a: string }>>().toEqualTypeOf<{ a: string }>();
  });
});

describe('RemoveBranding', () => {
  it('should remove brands from flattened types', () => {
    expectTypeOf<
      RemoveBranding<Pretty<Branded<{ child: Pretty<Branded<{ id: Branded<number, 'Id'> }, 'Child'>> }, 'Parent'>>>
    >().toEqualTypeOf<{ child: { id: number } }>();
  });

  it('should remove brands from primitives', () => {
    expectTypeOf<RemoveBranding<Branded<string, 'Test'>>>().toEqualTypeOf<string>();
  });

  it('should remove brands from nested properties', () => {
    expectTypeOf<
      RemoveBranding<{
        id: Branded<number, 'Id'>;
        user: { name: Branded<string, 'Name'>; active: boolean };
        tags: Branded<string, 'Tag'>[];
      }>
    >().toEqualTypeOf<{
      id: number;
      user: { name: string; active: boolean };
      tags: string[];
    }>();
  });

  it('should remove brands from objects', () => {
    expectTypeOf<RemoveBranding<Branded<{ a: string }, 'Test'>>>().toEqualTypeOf<{ a: string }>();
    expectTypeOf<
      RemoveBranding<
        Branded<{ id: Branded<number, 'Id'>; child: Branded<{ name: Branded<string, 'Name'> }, 'Child'> }, 'Parent'>
      >
    >().toEqualTypeOf<{ id: number; child: { name: string } }>();
  });

  it('should preserve property modifiers', () => {
    expectTypeOf<
      RemoveBranding<Branded<{ readonly a: Branded<string, 'A'>; b?: Branded<number, 'B'> }, 'Test'>>
    >().toEqualTypeOf<{ readonly a: string; b?: number }>();
  });

  it('should remove brands from arrays and tuples', () => {
    expectTypeOf<RemoveBranding<Branded<Branded<string, 'Item'>[], 'List'>>>().toEqualTypeOf<string[]>();
    expectTypeOf<RemoveBranding<readonly Branded<string, 'Item'>[]>>().toEqualTypeOf<readonly string[]>();
    expectTypeOf<RemoveBranding<Branded<[Branded<string, 'A'>, Branded<{ b: 1 }, 'B'>], 'Pair'>>>().toEqualTypeOf<
      [string, { b: 1 }]
    >();
  });

  it('should handle unions of branded objects and primitives', () => {
    expectTypeOf<RemoveBranding<Branded<{ a: string }, 'A'> | Branded<number, 'B'> | null>>().toEqualTypeOf<
      { a: string } | number | null
    >();
  });

  it('should preserve functions', () => {
    expectTypeOf<RemoveBranding<Branded<() => void, 'Test'>>>().toEqualTypeOf<() => void>();
    expectTypeOf<RemoveBranding<{ fn: (value: string) => number }>>().toEqualTypeOf<{
      fn: (value: string) => number;
    }>();
  });

  it('should preserve built-in objects', () => {
    expectTypeOf<RemoveBranding<Branded<Date, 'CreatedAt'>>>().toEqualTypeOf<Date>();
    expectTypeOf<RemoveBranding<{ date: Date; pattern: RegExp }>>().toEqualTypeOf<{ date: Date; pattern: RegExp }>();
    expectTypeOf<RemoveBranding<{ error: Error }>>().toEqualTypeOf<{ error: Error }>();
  });

  it('should remove brands from the properties of types that extend a built-in object', () => {
    class HttpError extends Error {
      declare status: Branded<number, 'Status'>;

      declare request?: { id: Branded<string, 'RequestId'> };
    }

    type PlainHttpError = RemoveBranding<Branded<HttpError, 'HttpError'>>;

    expectTypeOf<PlainHttpError>().toExtend<Error>();
    expectTypeOf<PlainHttpError['status']>().toEqualTypeOf<number>();
    expectTypeOf<PlainHttpError['request']>().toEqualTypeOf<{ id: string } | undefined>();
    expectTypeOf<PlainHttpError['cause']>().toEqualTypeOf<unknown>();

    type PlainDate = RemoveBranding<Date & { zone?: Branded<string, 'Zone'> }>;

    expectTypeOf<PlainDate>().toExtend<Date>();
    expectTypeOf<PlainDate['zone']>().toEqualTypeOf<string | undefined>();

    expectTypeOf<RemoveBranding<RegExp & { id: Branded<string, 'Id'> }>['id']>().toEqualTypeOf<string>();
  });

  it('should remove brands from plain objects that are structurally compatible with `Error`', () => {
    expectTypeOf<
      RemoveBranding<{ name: Branded<string, 'Name'>; message: string; id: Branded<number, 'Id'> }>
    >().toEqualTypeOf<{ name: string; message: string; id: number }>();
  });

  it('should preserve functions that have properties', () => {
    type Fn = { (value: string): number; id: Branded<string, 'Id'> };

    expectTypeOf<RemoveBranding<Fn>>().toEqualTypeOf<Fn>();
  });

  it('should preserve `any` and `unknown`', () => {
    expectTypeOf<RemoveBranding<any>>().toBeAny();
    expectTypeOf<RemoveBranding<unknown>>().toBeUnknown();
    expectTypeOf<RemoveBranding<{ a: any; b: unknown }>>().toEqualTypeOf<{ a: any; b: unknown }>();
  });

  it('should handle recursive types', () => {
    type Tree = Branded<{ id: Branded<number, 'Id'>; children: Tree[] }, 'Tree'>;

    expectTypeOf<RemoveBranding<Tree>['children'][number]['children'][number]['id']>().toEqualTypeOf<number>();
  });
});
