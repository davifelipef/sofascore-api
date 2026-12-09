import { z } from "zod";

export const statisticItemSchema = z.looseObject({
  name: z.string(),
  key: z.string(),

  home: z.string(),
  away: z.string(),

  homeValue: z.number(),
  awayValue: z.number(),

  homeTotal: z.number().optional(),
  awayTotal: z.number().optional(),

  compareCode: z.number().int(),
  renderType: z.number().int(),

  statisticsType: z.string(),
  valueType: z.string(),

  avgRatingVersion: z.number().int().optional()
});

export const statisticGroupSchema = z.looseObject({
  groupName: z.string(),

  statisticsItems: z.array(
    statisticItemSchema
  )
});

export const statisticPeriodSchema = z.looseObject({
  period: z.string(),

  groups: z.array(
    statisticGroupSchema
  )
});

export const statisticsResponseSchema = z.looseObject({
  statistics: z.array(statisticPeriodSchema)
});