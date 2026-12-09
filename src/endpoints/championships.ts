import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";
import type { Championship } from "../types/championship.js";

import {
  championshipResponseSchema
} from "../schemas/championship.schema.js";

/**
 * Provides access to championship-related endpoints.
 */
export class Championships {
  constructor(
    private readonly client: SofascoreClient
  ) {}

  /**
   * Retrieves a championship by its unique identifier.
   */
  async get(
    id: number,
    options?: RequestOptions
  ): Promise<Championship> {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new RangeError(
        "Championship ID must be a positive integer."
      );
    }

    const response = await this.client.request(
      `/unique-tournament/${id}`,
      championshipResponseSchema,
      options
    );

    return response.uniqueTournament;
  }
}