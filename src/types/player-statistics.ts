import type { z } from "zod";

import type {
  playerStatisticsSchema
} from "../schemas/player-statistics.schema.js";

export type PlayerStatistics = z.infer<
  typeof playerStatisticsSchema
>;