import { describe, expect, it } from 'vitest';

import { getRandomItem } from '../src/getRandomItem.js';

describe('getRandomItem()', () => {
  it('Returns a random item from an array', () => {
    expect(getRandomItem([1])).toEqual(1);

    expect(getRandomItem([1, 2, 3])).toBeTypeOf('number');
  });

  it('Returns undefined when input is empty', () => {
    expect(getRandomItem([])).toBeUndefined();
  });

  it('Returns an item that is in the input', () => {
    const data = ['a', 'b', 'c'];

    expect(data).toContain(getRandomItem(data));
  });

  it('Can be passed as a callback', () => {
    expect([[1], [2], []].map(getRandomItem)).toEqual([1, 2, undefined]);
  });
});
