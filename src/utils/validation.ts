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

export function validatePage(page: number): void {
  if (!Number.isSafeInteger(page) || page < 0) {
    throw new RangeError(
      "Page must be a non-negative integer."
    );
  }
}