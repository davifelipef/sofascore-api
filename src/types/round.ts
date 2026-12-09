import type { z } from "zod";

import type {
  roundSchema,
  roundsResponseSchema
} from "../schemas/round.schema.js";

export type Round = z.infer<typeof roundSchema>;

export type RoundsResponse = z.infer<
  typeof roundsResponseSchema
>;