import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";

import type {
  Match,
  MatchesResponse
} from "../types/match.js";

import {
  matchResponseSchema,
  matchesResponseSchema
} from "../schemas/match.schema.js";

import {
  validateId,
  validatePage
} from "../utils/validation.js";

export class Matches {
  constructor(
    private readonly client: SofascoreClient
  ) {}

  async get(
    id: number,
    options?: RequestOptions
  ): Promise<Match> {
    validateId(id, "Match");

    const response = await this.client.request(
      `/event/${id}`,
      matchResponseSchema,
      options
    );

    return response.event;
  }

  async listByRound(
    championshipId: number,
    seasonId: number,
    round: number,
    options?: RequestOptions
  ): Promise<MatchesResponse> {
    validateId(championshipId, "Championship");
    validateId(seasonId, "Season");
    validateId(round, "Round");

    return this.client.request(
      `/unique-tournament/${championshipId}/season/${seasonId}/events/round/${round}`,
      matchesResponseSchema,
      options
    );
  }

  async listPrevious(
    championshipId: number,
    seasonId: number,
    page = 0,
    options?: RequestOptions
  ): Promise<MatchesResponse> {
    return this.listPaginated(
      championshipId,
      seasonId,
      "last",
      page,
      options
    );
  }

  async listUpcoming(
    championshipId: number,
    seasonId: number,
    page = 0,
    options?: RequestOptions
  ): Promise<MatchesResponse> {
    return this.listPaginated(
      championshipId,
      seasonId,
      "next",
      page,
      options
    );
  }

  private async listPaginated(
    championshipId: number,
    seasonId: number,
    direction: "last" | "next",
    page: number,
    options?: RequestOptions
  ): Promise<MatchesResponse> {
    validateId(championshipId, "Championship");
    validateId(seasonId, "Season");
    validatePage(page);

    return this.client.request(
      `/unique-tournament/${championshipId}/season/${seasonId}/events/${direction}/${page}`,
      matchesResponseSchema,
      options
    );
  }
}