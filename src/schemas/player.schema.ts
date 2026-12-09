import { z } from "zod";

import { teamSchema } from "./team.schema.js";

import {
  countrySchema,
  marketValueSchema,
  fieldTranslationsSchema
} from "./common.schema.js";

export const playerSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),

  firstName: z.string().optional(),
  lastName: z.string().optional(),
  shortName: z.string().optional(),

  team: teamSchema.optional(),
  country: countrySchema.optional(),

  position: z.string().optional(),
  positionsDetailed: z.array(z.string()).optional(),

  jerseyNumber: z.string().optional(),
  shirtNumber: z.number().int().optional(),

  height: z.number().optional(),
  weight: z.number().optional(),
  preferredFoot: z.string().optional(),

  dateOfBirth: z.string().optional(),
  dateOfBirthTimestamp: z.number().int().optional(),
  contractUntilTimestamp: z.number().int().optional(),

  proposedMarketValue: z.number().nonnegative().optional(),
  proposedMarketValueRaw: marketValueSchema.optional(),
  marketValueCurrency: z.string().optional(),

  userCount: z.number().int().nonnegative().optional(),
  gender: z.string().optional(),
  sofascoreId: z.string().optional(),

  deceased: z.boolean().optional(),
  underage: z.boolean().optional(),
  retired: z.boolean().optional(),
  createdByEditor: z.boolean().optional(),

  injury: z.looseObject({}).optional(),

  fieldTranslations: fieldTranslationsSchema.optional()
});

export const playerResponseSchema = z.looseObject({
  player: playerSchema
});

export const playersResponseSchema = z.looseObject({
  players: z.array(playerResponseSchema)
});