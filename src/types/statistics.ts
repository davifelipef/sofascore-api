import type { z } from "zod";

import type {
  statisticItemSchema,
  statisticGroupSchema,
  statisticPeriodSchema,
  statisticsResponseSchema
} from "../schemas/statistics.schema.js";

export type StatisticItem = z.infer<
  typeof statisticItemSchema
>;

export type StatisticGroup = z.infer<
  typeof statisticGroupSchema
>;

export type StatisticPeriod = z.infer<
  typeof statisticPeriodSchema
>;

export type StatisticsResponse = z.infer<
  typeof statisticsResponseSchema
>;