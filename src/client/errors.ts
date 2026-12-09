/**
 * Base error for all library-specific errors.
 */
export class SofascoreError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = new.target.name;
  }
}

/**
 * Represents a failed HTTP request.
 */
export class HttpError extends SofascoreError {
  constructor(
    public readonly status: number,
    public readonly url: string,
    public readonly retryAfter?: string
  ) {
    super(`HTTP ${status}: ${url}`);
  }
}

/**
 * Represents a failure in the underlying transport.
 */
export class TransportError extends SofascoreError {}

/**
 * Represents an invalid response received from the API.
 */
export class ValidationError extends SofascoreError {}