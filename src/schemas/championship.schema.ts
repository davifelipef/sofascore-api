import { z } from "zod";

export const sportSchema = z.looseObject({
  id: z.number().int(),
  name: z.string(),
  slug: z.string()
});

export const categorySchema = z.looseObject({
  id: z.number().int(),
  name: z.string(),
  slug: z.string(),
  sport: sportSchema
});

export const championshipSchema = z.looseObject({
  id: z.number().int(),
  name: z.string(),
  slug: z.string(),
  category: categorySchema,

  hasRounds: z.boolean().optional(),
  hasGroups: z.boolean().optional(),
  hasPlayoffSeries: z.boolean().optional(),

  gender: z.string().optional(),
  tier: z.number().int().optional(),

  primaryColorHex: z.string().optional(),
  secondaryColorHex: z.string().optional(),

  startDateTimestamp: z.number().optional(),
  endDateTimestamp: z.number().optional(),

  userCount: z.number().int().nonnegative().optional(),
  displayInverseHomeAwayTeams: z.boolean().optional(),
});

export const championshipResponseSchema = z.looseObject({
  uniqueTournament: championshipSchema
});

export const championshipSearchResponseSchema = z.looseObject({
  uniqueTournaments: z.array(championshipSchema)
});