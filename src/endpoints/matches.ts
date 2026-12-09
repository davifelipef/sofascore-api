import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";

import type {
  Match,
  MatchesResponse
} from "../types/match.js";

import type {
  LineupsResponse
} from "../types/lineup.js";

import type {
  StatisticsResponse
} from "../types/statistics.js";

import type {
  IncidentsResponse
} from "../types/incident.js";

import {
  matchResponseSchema,
  matchesResponseSchema
} from "../schemas/match.schema.js";

import {
  lineupsResponseSchema
} from "../schemas/lineup.schema.js";

import {
  statisticsResponseSchema
} from "../schemas/statistics.schema.js";

import {
  incidentsResponseSchema
} from "../schemas/incident.schema.js";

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

  async getLineups(
    matchId: number,
    options?: RequestOptions
  ): Promise<LineupsResponse> {
    validateId(matchId, "Match");

    return this.client.request(
      `/event/${matchId}/lineups`,
      lineupsResponseSchema,
      options
    );
  }

  async getStatistics(
    matchId: number,
    options?: RequestOptions
  ): Promise<StatisticsResponse> {
    validateId(matchId, "Match");

    return this.client.request(
      `/event/${matchId}/statistics`,
      statisticsResponseSchema,
      options
    );
  }

  async getIncidents(
    matchId: number,
    options?: RequestOptions
  ): Promise<IncidentsResponse> {
    validateId(matchId, "Match");

    return this.client.request(
      `/event/${matchId}/incidents`,
      incidentsResponseSchema,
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