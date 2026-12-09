import { z } from "zod";

export const seasonSchema = z.looseObject({
  id: z.number().int().positive(),
  name: z.string(),
  year: z.string(),
  editor: z.boolean().optional(),
  seasonCoverageInfo: z.looseObject({}).optional()
});

export const seasonsResponseSchema = z.looseObject({
  seasons: z.array(seasonSchema)
});