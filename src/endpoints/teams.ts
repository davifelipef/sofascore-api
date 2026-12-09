import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";

import type {
  Team,
  TeamResponse
} from "../types/team.js";

import {
  teamResponseSchema,
  teamsResponseSchema
} from "../schemas/team.schema.js";

import { validateId } from "../utils/validation.js";

/**
 * Provides access to team-related endpoints.
 */
export class Teams {
  constructor(
    private readonly client: SofascoreClient
  ) {}

  /**
   * Retrieves detailed information about a team.
   */
  async get(
    id: number,
    options?: RequestOptions
  ): Promise<TeamResponse> {
    validateId(id, "Team");

    return this.client.request(
      `/team/${id}`,
      teamResponseSchema,
      options
    );
  }

  /**
   * Lists all teams participating in a championship season.
   */
  async list(
    championshipId: number,
    seasonId: number,
    options?: RequestOptions
  ): Promise<Team[]> {
    validateId(championshipId, "Championship");
    validateId(seasonId, "Season");

    const response = await this.client.request(
      `/unique-tournament/${championshipId}/season/${seasonId}/teams`,
      teamsResponseSchema,
      options
    );

    return response.teams;
  }
}