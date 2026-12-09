import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";
import type { Season } from "../types/season.js";

import {
  seasonsResponseSchema
} from "../schemas/season.schema.js";

import { validateId } from "../utils/validation.js";

/**
 * Provides access to season-related endpoints.
 */
export class Seasons {
  constructor(
    private readonly client: SofascoreClient
  ) {}

  /**
   * Lists all available seasons of a championship.
   */
  async list(
    championshipId: number,
    options?: RequestOptions
  ): Promise<Season[]> {
    validateId(championshipId, "Championship");

    const response = await this.client.request(
      `/unique-tournament/${championshipId}/seasons`,
      seasonsResponseSchema,
      options
    );

    return response.seasons;
  }
}