import { z } from "zod";

import { playerSchema } from "./player.schema.js";
import { managerSchema } from "./team.schema.js";
import { kitColorsSchema } from "./common.schema.js";

export const incidentSchema = z.looseObject({
  id: z.number().int().positive().optional(),

  incidentType: z.string(),
  incidentClass: z.string().optional(),

  // Timing
  time: z.number().int(),
  addedTime: z.number().int().optional(),
  timeSeconds: z.number().int().optional(),
  periodTimeSeconds: z.number().int().optional(),
  reversedPeriodTime: z.number().int().optional(),
  reversedPeriodTimeSeconds:
    z.number().int().optional(),

  isHome: z.boolean().optional(),
  isLive: z.boolean().optional(),

  // Participants
  player: playerSchema.optional(),
  playerName: z.string().optional(),
  manager: managerSchema.optional(),

  // Goals
  assist1: playerSchema.optional(),
  homeScore: z.number().int().optional(),
  awayScore: z.number().int().optional(),
  from: z.string().optional(),

  footballPassingNetworkAction:
    z.array(z.unknown()).optional(),

  // Substitutions
  playerIn: playerSchema.optional(),
  playerOut: playerSchema.optional(),
  injury: z.boolean().optional(),

  // Cards
  reason: z.string().optional(),
  rescinded: z.boolean().optional(),
  benchTime: z.number().int().optional(),

  // VAR
  confirmed: z.boolean().optional(),

  // Periods and stoppage time
  text: z.string().optional(),
  length: z.number().int().optional()
});

export const incidentsResponseSchema = z.looseObject({
  incidents: z.array(incidentSchema),

  home: kitColorsSchema.optional(),
  away: kitColorsSchema.optional()
});