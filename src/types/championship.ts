import type { z } from "zod";

import type {
  sportSchema,
  categorySchema,
  championshipSchema,
  championshipResponseSchema,
  championshipSearchResponseSchema
} from "../schemas/championship.schema.js";

export type Sport = z.infer<typeof sportSchema>;

export type Category = z.infer<typeof categorySchema>;

export type Championship = z.infer<
  typeof championshipSchema
>;

export type ChampionshipResponse = z.infer<
  typeof championshipResponseSchema
>;

export type ChampionshipSearchResponse = z.infer<
  typeof championshipSearchResponseSchema
>;