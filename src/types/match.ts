import type { z } from "zod";

import type {
  matchStatusSchema,
  matchScoreSchema,
  matchTimeSchema,
  matchTournamentSchema,
  matchVenueSchema,
  matchSchema,
  matchResponseSchema,
  matchesResponseSchema
} from "../schemas/match.schema.js";

export type MatchStatus = z.infer<typeof matchStatusSchema>;

export type MatchScore = z.infer<typeof matchScoreSchema>;

export type MatchTime = z.infer<typeof matchTimeSchema>;

export type MatchTournament = z.infer<typeof matchTournamentSchema>;

export type MatchVenue = z.infer<typeof matchVenueSchema>;

export type Match = z.infer<typeof matchSchema>;

export type MatchResponse = z.infer<typeof matchResponseSchema>;

export type MatchesResponse = z.infer<typeof matchesResponseSchema>;