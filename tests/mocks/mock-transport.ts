import type {
  Transport,
  RequestOptions
} from "../../src/client/transport.js";

import {
  HttpError,
  TransportError
} from "../../src/client/errors.js";

/**
 * In-memory transport used for automated testing.
 */
export class MockTransport implements Transport {
  private readonly responses = new Map<string, unknown>();

  private readonly requests: string[] = [];

  private closed = false;

  /**
   * Registers a response for an endpoint.
   */
  register(path: string, response: unknown): void {
    this.responses.set(path, response);
  }

  /**
   * Returns all requested endpoint paths.
   */
  getRequests(): readonly string[] {
    return [...this.requests];
  }

  async get(
    path: string,
    options?: RequestOptions
  ): Promise<unknown> {
    if (this.closed) {
      throw new TransportError("Transport is closed.");
    }

    options?.signal?.throwIfAborted();

    this.requests.push(path);

    if (!this.responses.has(path)) {
      throw new HttpError(404, path);
    }

    return structuredClone(this.responses.get(path));
  }

  async close(): Promise<void> {
    this.closed = true;
  }
}