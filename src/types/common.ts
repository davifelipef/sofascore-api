import type { z } from "zod";

import type {
  countrySchema,
  marketValueSchema,
  fieldTranslationsSchema
} from "../schemas/common.schema.js";

export type Country = z.infer<typeof countrySchema>;

export type MarketValue = z.infer<
  typeof marketValueSchema
>;

export type FieldTranslations = z.infer<
  typeof fieldTranslationsSchema
>;