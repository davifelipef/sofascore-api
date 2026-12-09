/**
 * Validates a resource identifier.
 */
export function validateId(
  id: number,
  resource: string
): void {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new RangeError(
      `${resource} ID must be a positive integer.`
    );
  }
}