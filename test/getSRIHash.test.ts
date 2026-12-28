import { describe, expect, it } from 'vitest';

import { getSRIHash, type ShaAlgorithm } from '../src/getSRIHash.js';

describe('getSRIHash()', () => {
  it('Returns a subresource integrity hash', async () => {
    await expect(getSRIHash('sha-256', '')).resolves.toEqual(expect.stringMatching(/^sha256-.+/));
  });

  describe('Accepts string and BufferSource content', () => {
    const text = 'hello world';
    const expected = 'sha256-uU0nuZNNPgilLlLX2n2r+sSE7+N6U4DukIj3rOLvzek=';
    const bytes = new TextEncoder().encode(text);

    // Surrounding bytes that must not be included in the hash.
    const padded = new TextEncoder().encode(`--${text}--`);

    it.each([
      { type: 'string', content: text },
      { type: 'Uint8Array', content: bytes },
      { type: 'ArrayBuffer', content: bytes.buffer },
      { type: 'DataView', content: new DataView(bytes.buffer) },
      { type: 'Uint8Array view of a larger buffer', content: padded.subarray(2, -2) },
    ])('$type', async ({ content }) => {
      await expect(getSRIHash('sha-256', content)).resolves.toBe(expected);
    });
  });

  it.each([
    { algorithm: 'sha-256', prefix: 'sha256-' },
    { algorithm: 'SHA-256', prefix: 'sha256-' },
    { algorithm: 'SHA-384', prefix: 'sha384-' },
    { algorithm: 'SHA-512', prefix: 'sha512-' },
  ] satisfies { algorithm: ShaAlgorithm; prefix: string }[])(
    'Uses the lowercase prefix $prefix for $algorithm',
    async ({ algorithm, prefix }) => {
      const hash = await getSRIHash(algorithm, '');

      expect(hash.startsWith(prefix)).toBe(true);
    },
  );

  it('Unrecognized algorithm name will throw', async () => {
    await expect(getSRIHash('sha9999' as unknown as ShaAlgorithm, '')).rejects.toThrow();
  });
});
