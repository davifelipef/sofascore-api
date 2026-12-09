import type {
  Transport,
  RequestOptions
} from "./transport.js";
import type { ZodType } from "zod";
import { ValidationError } from "./errors.js";
import { Championships } from "../endpoints/championships.js";
import { Seasons } from "../endpoints/seasons.js";
import { Rounds } from "../endpoints/rounds.js";
import { Teams } from "../endpoints/teams.js";
import { Players } from "../endpoints/players.js";
import { Matches } from "../endpoints/matches.js";

/**
 * Main entry point for the Sofascore API library.
 */
export class SofascoreClient {
  public readonly championships: Championships;
  public readonly seasons: Seasons;
  public readonly rounds: Rounds;
  public readonly teams: Teams;
  public readonly players: Players;
  public readonly matches: Matches;

  constructor(
    private readonly transport: Transport
  ) {
    this.championships = new Championships(this);
    this.seasons = new Seasons(this);
    this.rounds = new Rounds(this);
    this.teams = new Teams(this);
    this.players = new Players(this);
    this.matches = new Matches(this);
  }

  /**
   * Retrieves and validates data from an endpoint.
   */
  async request<T>(
    path: string,
    schema: ZodType<T>,
    options?: RequestOptions
  ): Promise<T> {
    const data = await this.transport.get(path, options);

    const result = schema.safeParse(data);

    if (!result.success) {
      throw new ValidationError(
        `Invalid response from endpoint: ${path}`,
        { cause: result.error }
      );
    }

    return result.data;
  }

  /**
   * Releases resources allocated by the client.
   */
  async close(): Promise<void> {
    await this.transport.close();
  }
}