import { z } from "zod";

import {
  sportSchema,
  categorySchema,
  championshipSchema
} from "./championship.schema.js";

import {
  countrySchema,
  fieldTranslationsSchema
} from "./common.schema.js";

export const teamColorsSchema = z.looseObject({
  primary: z.string().optional(),
  secondary: z.string().optional(),
  text: z.string().optional()
});

export const managerSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string().optional(),
  shortName: z.string().optional(),
  country: countrySchema.optional(),
  fieldTranslations: fieldTranslationsSchema.optional()
});

export const citySchema = z.looseObject({
  id: z.number().int().positive().optional(),
  name: z.string(),
  country: countrySchema.optional()
});

export const venueCoordinatesSchema = z.looseObject({
  latitude: z.number(),
  longitude: z.number()
});

export const venueSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string().optional(),
  capacity: z.number().int().nonnegative().optional(),
  city: citySchema.optional(),
  country: countrySchema.optional(),
  venueCoordinates: venueCoordinatesSchema.optional(),
  hidden: z.boolean().optional(),
  fieldTranslations: fieldTranslationsSchema.optional(),

  stadium: z.looseObject({
    name: z.string(),
    capacity: z.number().int().nonnegative().optional()
  }).optional()
});

export const tournamentSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),
  category: categorySchema.optional(),
  uniqueTournament: championshipSchema.optional(),
  priority: z.number().int().optional(),
  isLive: z.boolean().optional(),
  fieldTranslations: fieldTranslationsSchema.optional()
});

export const teamSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),

  shortName: z.string().optional(),
  fullName: z.string().optional(),
  nameCode: z.string().optional(),
  gender: z.string().optional(),

  sport: sportSchema.optional(),
  category: categorySchema.optional(),
  country: countrySchema.optional(),

  tournament: tournamentSchema.optional(),
  primaryUniqueTournament: championshipSchema.optional(),

  manager: managerSchema.optional(),
  venue: venueSchema.optional(),
  teamColors: teamColorsSchema.optional(),

  userCount: z.number().int().nonnegative().optional(),
  foundationDateTimestamp: z.number().int().optional(),

  class: z.number().int().optional(),
  type: z.number().int().optional(),
  disabled: z.boolean().optional(),
  national: z.boolean().optional(),

  fieldTranslations: fieldTranslationsSchema.optional()
});

export const pregameFormSchema = z.looseObject({
  avgRating: z.string().optional(),
  position: z.number().int().optional(),
  value: z.string().optional(),
  form: z.array(z.string()).optional()
});

export const teamResponseSchema = z.looseObject({
  team: teamSchema,
  pregameForm: pregameFormSchema.optional(),
  editorEntity: z.boolean().optional()
});

export const teamsResponseSchema = z.looseObject({
  teams: z.array(teamSchema)
});