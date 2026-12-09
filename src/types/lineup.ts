import type { z } from "zod";

import type {
  seasonRatingCategorySchema,
  seasonRatingBreakdownSchema,
  lineupPlayerSchema,
  missingPlayerSchema,
  teamLineupSchema,
  lineupsResponseSchema
} from "../schemas/lineup.schema.js";

export type SeasonRatingCategory = z.infer<
  typeof seasonRatingCategorySchema
>;

export type SeasonRatingBreakdown = z.infer<
  typeof seasonRatingBreakdownSchema
>;

export type LineupPlayer = z.infer<
  typeof lineupPlayerSchema
>;

export type MissingPlayer = z.infer<
  typeof missingPlayerSchema
>;

export type TeamLineup = z.infer<
  typeof teamLineupSchema
>;

export type LineupsResponse = z.infer<
  typeof lineupsResponseSchema
>;