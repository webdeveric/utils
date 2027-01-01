/* eslint-disable @typescript-eslint/no-explicit-any */

import { describe, expectTypeOf, it } from 'vitest';

import type {
  DeepPartial,
  HasOnlyNumericKeys,
  IfAny,
  IntersectionOf,
  IsAny,
  ParseNumber,
  UnionOf,
} from '../../src/types/utils.js';

describe('HasOnlyNumericKeys', () => {
  it('should return false for non-numeric keys', () => {
    expectTypeOf<HasOnlyNumericKeys<{ name: string }>>().toEqualTypeOf<false>();
  });

  it('should return true for objects with numeric keys', () => {
    expectTypeOf<HasOnlyNumericKeys<{ 0: string }>>().toEqualTypeOf<true>();
  });
});

describe('IsAny', () => {
  it('should return true for any', () => {
    expectTypeOf<IsAny<any>>().toEqualTypeOf<true>();
  });

  it('should return false for other types', () => {
    expectTypeOf<IsAny<unknown>>().toEqualTypeOf<false>();
    expectTypeOf<IsAny<never>>().toEqualTypeOf<false>();
    expectTypeOf<IsAny<0>>().toEqualTypeOf<false>();
    expectTypeOf<IsAny<1>>().toEqualTypeOf<false>();
    expectTypeOf<IsAny<string | undefined>>().toEqualTypeOf<false>();
    expectTypeOf<IsAny<{ a: any }>>().toEqualTypeOf<false>();
  });
});

describe('IfAny', () => {
  it('should return the first type for any', () => {
    expectTypeOf<IfAny<any, 'yes', 'no'>>().toEqualTypeOf<'yes'>();
  });

  it('should return the second type for other types', () => {
    expectTypeOf<IfAny<unknown, 'yes', 'no'>>().toEqualTypeOf<'no'>();
    expectTypeOf<IfAny<never, 'yes', 'no'>>().toEqualTypeOf<'no'>();
    expectTypeOf<IfAny<string, 'yes', 'no'>>().toEqualTypeOf<'no'>();
  });
});

describe('ParseNumber', () => {
  it('should return never for non-numeric strings', () => {
    expectTypeOf<ParseNumber<'name'>>().toEqualTypeOf<never>();
    expectTypeOf<ParseNumber<'Infinity'>>().toEqualTypeOf<never>();
  });

  it('should return the number for numeric strings', () => {
    expectTypeOf<ParseNumber<'123' | '456'>>().toEqualTypeOf<123 | 456>();
    expectTypeOf<ParseNumber<'123.456'>>().toEqualTypeOf<123.456>();
    expectTypeOf<ParseNumber<'-789'>>().toEqualTypeOf<-789>();
  });
});

describe('DeepPartial', () => {
  it('should make all properties optional', () => {
    expectTypeOf<
      DeepPartial<{
        a: number;
        b: { c: string };
        d: {
          e: boolean;
          f: symbol[][];
        }[];
      }>
    >().toEqualTypeOf<{
      a?: number;
      b?: {
        c?: string;
      };
      d?: {
        e?: boolean;
        f?: symbol[][];
      }[];
    }>();
  });

  it('handles primitives', () => {
    expectTypeOf<DeepPartial<string>>().toEqualTypeOf<string>();
    expectTypeOf<DeepPartial<number>>().toEqualTypeOf<number>();
    expectTypeOf<DeepPartial<boolean>>().toEqualTypeOf<boolean>();
  });

  it('handles arrays of primitives', () => {
    expectTypeOf<DeepPartial<string[]>>().toEqualTypeOf<string[]>();
    expectTypeOf<DeepPartial<number[]>>().toEqualTypeOf<number[]>();
    expectTypeOf<DeepPartial<boolean[]>>().toEqualTypeOf<boolean[]>();
  });
});

describe('UnionOf', () => {
  it('should return a union of the tuple element types', () => {
    expectTypeOf<UnionOf<[1, 'a', true]>>().toEqualTypeOf<1 | 'a' | true>();
    expectTypeOf<UnionOf<readonly ['a', 'b']>>().toEqualTypeOf<'a' | 'b'>();
  });

  it('should return never for an empty tuple', () => {
    expectTypeOf<UnionOf<[]>>().toEqualTypeOf<never>();
  });

  it('should return the element type for arrays', () => {
    expectTypeOf<UnionOf<string[]>>().toEqualTypeOf<string>();
    expectTypeOf<UnionOf<[number, ...string[]]>>().toEqualTypeOf<number | string>();
  });

  it('should include undefined for optional elements', () => {
    expectTypeOf<UnionOf<[1, 2?]>>().toEqualTypeOf<1 | 2 | undefined>();
  });

  it('should support long tuples', () => {
    // prettier-ignore
    type Values = [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
      20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
      40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
      60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
      80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99,
    ];

    expectTypeOf<UnionOf<Values>>().toEqualTypeOf<Values[number]>();
    expectTypeOf<0 | 50 | 99>().toExtend<UnionOf<Values>>();
  });
});

describe('IntersectionOf', () => {
  it('should return an intersection of the tuple element types', () => {
    expectTypeOf<IntersectionOf<[{ a: 1 }, { b: 2 }]>>().toEqualTypeOf<{ a: 1 } & { b: 2 }>();
    expectTypeOf<IntersectionOf<readonly [{ a: 1 }, { b: 2 }]>>().toEqualTypeOf<{ a: 1 } & { b: 2 }>();
    expectTypeOf<IntersectionOf<[string, 'a']>>().toEqualTypeOf<'a'>();
  });

  it('should return unknown for an empty tuple', () => {
    expectTypeOf<IntersectionOf<[]>>().toEqualTypeOf<unknown>();
  });

  it('should support long tuples', () => {
    type Values = [
      { k0: 0 },
      { k1: 1 },
      { k2: 2 },
      { k3: 3 },
      { k4: 4 },
      { k5: 5 },
      { k6: 6 },
      { k7: 7 },
      { k8: 8 },
      { k9: 9 },
      { k10: 10 },
      { k11: 11 },
      { k12: 12 },
      { k13: 13 },
      { k14: 14 },
      { k15: 15 },
      { k16: 16 },
      { k17: 17 },
      { k18: 18 },
      { k19: 19 },
      { k20: 20 },
      { k21: 21 },
      { k22: 22 },
      { k23: 23 },
      { k24: 24 },
      { k25: 25 },
      { k26: 26 },
      { k27: 27 },
      { k28: 28 },
      { k29: 29 },
      { k30: 30 },
      { k31: 31 },
      { k32: 32 },
      { k33: 33 },
      { k34: 34 },
      { k35: 35 },
      { k36: 36 },
      { k37: 37 },
      { k38: 38 },
      { k39: 39 },
      { k40: 40 },
      { k41: 41 },
      { k42: 42 },
      { k43: 43 },
      { k44: 44 },
      { k45: 45 },
      { k46: 46 },
      { k47: 47 },
      { k48: 48 },
      { k49: 49 },
      { k50: 50 },
      { k51: 51 },
      { k52: 52 },
      { k53: 53 },
      { k54: 54 },
      { k55: 55 },
      { k56: 56 },
      { k57: 57 },
      { k58: 58 },
      { k59: 59 },
      { k60: 60 },
      { k61: 61 },
      { k62: 62 },
      { k63: 63 },
      { k64: 64 },
      { k65: 65 },
      { k66: 66 },
      { k67: 67 },
      { k68: 68 },
      { k69: 69 },
      { k70: 70 },
      { k71: 71 },
      { k72: 72 },
      { k73: 73 },
      { k74: 74 },
      { k75: 75 },
      { k76: 76 },
      { k77: 77 },
      { k78: 78 },
      { k79: 79 },
      { k80: 80 },
      { k81: 81 },
      { k82: 82 },
      { k83: 83 },
      { k84: 84 },
      { k85: 85 },
      { k86: 86 },
      { k87: 87 },
      { k88: 88 },
      { k89: 89 },
      { k90: 90 },
      { k91: 91 },
      { k92: 92 },
      { k93: 93 },
      { k94: 94 },
      { k95: 95 },
      { k96: 96 },
      { k97: 97 },
      { k98: 98 },
      { k99: 99 },
    ];

    expectTypeOf<IntersectionOf<Values>>().toExtend<{ k0: 0; k50: 50; k99: 99 }>();
    expectTypeOf<IntersectionOf<Values>>().not.toBeNever();
  });
});
