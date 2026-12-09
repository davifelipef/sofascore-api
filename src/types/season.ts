import type { z } from "zod";

import type {
  seasonSchema,
  seasonsResponseSchema
} from "../schemas/season.schema.js";

export type Season = z.infer<typeof seasonSchema>;

export type SeasonsResponse = z.infer<
  typeof seasonsResponseSchema
>;