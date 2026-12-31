import { assertPredicate } from './assertion/assertPredicate.js';
import { oneOf } from './predicate/factory/oneOf.js';

import type { InferPredicateReturnType } from './types/functions.js';
import type { Replace } from './types/strings.js';

/**
 * Determine if the input is one of the supported SHA algorithms
 */
export const isShaAlgorithm = oneOf('SHA-256', 'SHA-384', 'SHA-512', 'sha-256', 'sha-384', 'sha-512');

export type ShaAlgorithm = InferPredicateReturnType<typeof isShaAlgorithm>;

export type SriPrefix<Algo extends ShaAlgorithm = ShaAlgorithm> = Lowercase<Replace<Algo, '-', ''>>;

export type SriHash<Algo extends ShaAlgorithm> = `${SriPrefix<Algo>}-${string}`;

/**
 * Lowercase and remove the dash since the allowed prefixes are currently sha256, sha384, and sha512.
 *
 * @internal
 * @see https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity#using_subresource_integrity
 */
function getSRIPrefix<Algo extends ShaAlgorithm>(algorithm: Algo): SriPrefix<Algo> {
  const prefix = algorithm.replace('-', '').toLowerCase();

  return prefix as SriPrefix<Algo>;
}

/**
 * Generate the subresource integrity hash using the global Web Crypto API.
 *
 * The currently supported algorithms are `sha-256`, `sha-384`, and `sha-512`.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity
 */
export async function getSRIHash<Algo extends ShaAlgorithm>(
  algorithm: Algo,
  // `BufferSource` is not used here because it requires the DOM lib.
  content: string | ArrayBuffer | ArrayBufferView<ArrayBuffer>,
): Promise<SriHash<Algo>> {
  assertPredicate(algorithm, isShaAlgorithm, 'algorithm must be sha-256, sha-384, or sha-512');

  const data = typeof content === 'string' ? new TextEncoder().encode(content) : content;

  const hashBuffer = await globalThis.crypto.subtle.digest(algorithm, data);

  const base64Encoded = btoa(String.fromCharCode(...new Uint8Array(hashBuffer)));

  return `${getSRIPrefix(algorithm)}-${base64Encoded}`;
}
