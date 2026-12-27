/**
 * Trims leading and trailing whitespace and uppercases ASCII letters only.
 * Unicode characters are preserved so lookalikes are rejected instead of
 * accidentally case-folding into ASCII characters.
 */
export function normalizeIdentifierInput(input: string): string {
  return input
    .trim()
    .replace(/[a-z]/g, (character) => character.toUpperCase());
}

/**
 * Detects any non-ASCII character (e.g., Unicode lookalike letters or dashes).
 */
export function hasNonAsciiCharacters(input: string): boolean {
  return /[^\x00-\x7F]/.test(input);
}
