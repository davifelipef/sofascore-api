import type { z } from "zod";

import type {
  playerSchema,
  playerResponseSchema,
  playersResponseSchema
} from "../schemas/player.schema.js";

export type Player = z.infer<typeof playerSchema>;

export type PlayerResponse = z.infer<
  typeof playerResponseSchema
>;

export type PlayersResponse = z.infer<
  typeof playersResponseSchema
>;