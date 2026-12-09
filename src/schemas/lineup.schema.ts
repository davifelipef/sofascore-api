import { z } from "zod";

import { playerSchema } from "./player.schema.js";
import { kitColorsSchema } from "./common.schema.js";
import {
  playerStatisticsSchema
} from "./player-statistics.schema.js";

export const seasonRatingCategorySchema = z.looseObject({
  value: z.number().optional(),

  expectedGoals: z.number().optional(),
  expectedGoalsOnTarget: z.number().optional(),
  totalShotsPerGame: z.number().optional(),
  shotsOnTargetPerGame: z.number().optional(),

  expectedAssists: z.number().optional(),
  accuratePassesPerGame: z.number().optional(),
  keyPassesPerGame: z.number().optional(),

  successfulDribblesPerGame: z.number().optional(),
  touchesPerGame: z.number().optional(),

  defensiveContributionsPerGame: z.number().optional(),
  duelsWonPerGame: z.number().optional(),

  goalsPrevented: z.number().optional(),
  savesPerGame: z.number().optional()
});

export const seasonRatingBreakdownSchema = z.looseObject({
  shot: seasonRatingCategorySchema.optional(),
  pass: seasonRatingCategorySchema.optional(),
  dribble: seasonRatingCategorySchema.optional(),
  defending: seasonRatingCategorySchema.optional(),
  goalkeeping: seasonRatingCategorySchema.optional()
});

export const lineupPlayerSchema = z.looseObject({
  player: playerSchema,

  teamId: z.number().int().positive(),

  shirtNumber: z.number().int().optional(),
  jerseyNumber: z.string().optional(),
  position: z.string().optional(),

  substitute: z.boolean(),
  captain: z.boolean().optional(),

  statistics: playerStatisticsSchema.optional(),

  avgRating: z.number().optional(),
  seasonRatingBreakdown:
    seasonRatingBreakdownSchema.optional()
});

export const missingPlayerSchema = z.looseObject({
  player: playerSchema,

  type: z.string(),
  reason: z.number().int().optional(),
  description: z.string().optional(),
  externalType: z.number().int().optional(),
  expectedEndDate: z.string().optional()
});

export const teamLineupSchema = kitColorsSchema.extend({
  players: z.array(lineupPlayerSchema),

  formation: z.string().optional(),

  missingPlayers: z.array(
    missingPlayerSchema
  ).optional(),

  supportStaff: z.array(
    z.looseObject({})
  ).optional()
});

export const lineupsResponseSchema = z.looseObject({
  confirmed: z.boolean(),

  home: teamLineupSchema,
  away: teamLineupSchema,

  statisticalVersion: z.number().int().optional()
});