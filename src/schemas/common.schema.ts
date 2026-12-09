import { z } from "zod";

export const countrySchema = z.looseObject({
  alpha2: z.string().optional(),
  alpha3: z.string().optional(),
  name: z.string().optional(),
  slug: z.string().optional()
});

export const marketValueSchema = z.looseObject({
  value: z.number().nonnegative(),
  currency: z.string()
});

export const fieldTranslationsSchema = z.looseObject({
  nameTranslation: z.record(
    z.string(),
    z.string()
  ).optional(),

  shortNameTranslation: z.record(
    z.string(),
    z.string()
  ).optional()
});

export const kitColorSchema = z.looseObject({
  primary: z.string(),
  number: z.string(),
  outline: z.string().optional(),
  fancyNumber: z.string().optional()
});

export const kitColorsSchema = z.looseObject({
  playerColor: kitColorSchema.optional(),
  goalkeeperColor: kitColorSchema.optional()
});