import { z } from "zod";

export const roundSchema = z.looseObject({
  round: z.number().int(),
  name: z.string().optional(),
  slug: z.string().optional()
});

export const roundsResponseSchema = z.looseObject({
  currentRound: roundSchema.optional(),
  rounds: z.array(roundSchema)
});