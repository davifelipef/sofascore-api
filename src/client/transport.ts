/**
 * Options for a transport request.
 */
export interface RequestOptions {
  signal?: AbortSignal;
}

/**
 * Defines the communication contract between
 * the API client and its underlying transport.
 */
export interface Transport {
  /**
   * Retrieves data from the specified endpoint.
   */
  get(
    path: string,
    options?: RequestOptions
  ): Promise<unknown>;

  /**
   * Releases resources allocated by the transport.
   */
  close(): Promise<void>;
}