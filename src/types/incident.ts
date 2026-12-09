import type { z } from "zod";

import type {
  incidentSchema,
  incidentsResponseSchema
} from "../schemas/incident.schema.js";

export type Incident = z.infer<
  typeof incidentSchema
>;

export type IncidentsResponse = z.infer<
  typeof incidentsResponseSchema
>;