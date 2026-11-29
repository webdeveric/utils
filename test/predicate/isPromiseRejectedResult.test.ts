import { describe, it, expect } from 'vitest';

import { isPromiseRejectedResult } from '../../src/predicate/isPromiseRejectedResult.js';

describe('isPromiseRejectedResult()', () => {
  it('Returns true for valid inputs', async () => {
    const result = await Promise.allSettled([Promise.resolve(), Promise.reject(new Error('test'))]);

    expect(isPromiseRejectedResult(result[0])).toBeFalsy();
    expect(isPromiseRejectedResult(result[1])).toBeTruthy();
  });
});
