import { describe, it, expect } from 'vitest';

import { isPromiseFulfilledResult } from '../../src/predicate/isPromiseFulfilledResult.js';

describe('isPromiseFulfilledResult()', () => {
  it('Returns true for valid inputs', async () => {
    const result = await Promise.allSettled([Promise.resolve(), Promise.reject(new Error('test'))]);

    expect(isPromiseFulfilledResult(result[0])).toBeTruthy();
    expect(isPromiseFulfilledResult(result[1])).toBeFalsy();
  });
});
