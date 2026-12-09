import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";
import type { RoundsResponse } from "../types/round.js";

import {
  roundsResponseSchema
} from "../schemas/round.schema.js";

import { validateId } from "../utils/validation.js";

/**
 * Provides access to round-related endpoints.
 */
export class Rounds {
  constructor(
    private readonly client: SofascoreClient
  ) {}

  /**
   * Lists all rounds and the current round
   * of a championship season.
   */
  async list(
    championshipId: number,
    seasonId: number,
    options?: RequestOptions
  ): Promise<RoundsResponse> {
    validateId(championshipId, "Championship");
    validateId(seasonId, "Season");

    return this.client.request(
      `/unique-tournament/${championshipId}/season/${seasonId}/rounds`,
      roundsResponseSchema,
      options
    );
  }
}