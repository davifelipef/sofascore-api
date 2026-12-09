import type { SofascoreClient } from "../client/client.js";
import type { RequestOptions } from "../client/transport.js";
import type { Player } from "../types/player.js";

import {
  playerResponseSchema,
  playersResponseSchema
} from "../schemas/player.schema.js";

import { validateId } from "../utils/validation.js";

/**
 * Provides access to player-related endpoints.
 */
export class Players {
  constructor(
    private readonly client: SofascoreClient
  ) {}

  /**
   * Retrieves detailed information about a player.
   */
  async get(
    id: number,
    options?: RequestOptions
  ): Promise<Player> {
    validateId(id, "Player");

    const response = await this.client.request(
      `/player/${id}`,
      playerResponseSchema,
      options
    );

    return response.player;
  }

  /**
   * Lists players associated with a team.
   */
  async list(
    teamId: number,
    options?: RequestOptions
  ): Promise<Player[]> {
    validateId(teamId, "Team");

    const response = await this.client.request(
      `/team/${teamId}/players`,
      playersResponseSchema,
      options
    );

    return response.players.map(
      entry => entry.player
    );
  }
}