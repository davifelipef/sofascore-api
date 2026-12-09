import { z } from "zod";
import {
  categorySchema,
  championshipSchema
} from "./championship.schema.js";
import { seasonSchema } from "./season.schema.js";
import { roundSchema } from "./round.schema.js";
import { teamSchema } from "./team.schema.js";

export const matchStatusSchema = z.looseObject({
  code: z.number().int(),
  type: z.string(),
  description: z.string()
});

export const matchScoreSchema = z.looseObject({
  current: z.number().optional(),
  display: z.number().optional(),
  period1: z.number().optional(),
  period2: z.number().optional(),
  normaltime: z.number().optional(),
  overtime: z.number().optional(),
  penalties: z.number().optional()
});

export const matchTimeSchema = z.looseObject({
  injuryTime1: z.number().optional(),
  injuryTime2: z.number().optional(),
  currentPeriodStartTimestamp: z.number().optional()
});

export const matchTournamentSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),
  category: categorySchema,
  uniqueTournament: championshipSchema.optional(),
  priority: z.number().optional(),
  isGroup: z.boolean().optional(),
  isLive: z.boolean().optional(),
  competitionType: z.number().int().optional()
});

export const matchVenueSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string().optional(),
  capacity: z.number().int().optional(),
  hidden: z.boolean().optional(),
  city: z.looseObject({
    name: z.string()
  }).optional(),
  venueCoordinates: z.looseObject({
    latitude: z.number(),
    longitude: z.number()
  }).optional()
});

export const matchSchema = z.looseObject({
  id: z.number().int().positive(),
  slug: z.string(),
  customId: z.string().optional(),

  tournament: matchTournamentSchema,
  season: seasonSchema.optional(),
  roundInfo: roundSchema.optional(),

  status: matchStatusSchema,

  homeTeam: teamSchema,
  awayTeam: teamSchema,

  homeScore: matchScoreSchema,
  awayScore: matchScoreSchema,
  time: matchTimeSchema.optional(),

  venue: matchVenueSchema.optional(),

  startTimestamp: z.number().int(),
  winnerCode: z.number().int().optional(),

  detailId: z.number().int().optional(),

  defaultPeriodCount: z.number().int().optional(),
  defaultPeriodLength: z.number().int().optional(),
  defaultOvertimeLength: z.number().int().optional(),

  hasXg: z.boolean().optional(),
  hasEventPlayerStatistics: z.boolean().optional(),
  hasEventPlayerHeatMap: z.boolean().optional(),
  hasGlobalHighlights: z.boolean().optional(),

  finalResultOnly: z.boolean().optional(),
  feedLocked: z.boolean().optional(),
  isEditor: z.boolean().optional()
});

export const matchResponseSchema = z.looseObject({
  event: matchSchema
});

export const matchesResponseSchema = z.looseObject({
  events: z.array(matchSchema),
  hasNextPage: z.boolean()
});