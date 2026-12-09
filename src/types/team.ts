import type { z } from "zod";

import type {
  teamSchema,
  teamColorsSchema,
  managerSchema,
  citySchema,
  venueSchema,
  venueCoordinatesSchema,
  tournamentSchema,
  pregameFormSchema,
  teamResponseSchema,
  teamsResponseSchema
} from "../schemas/team.schema.js";

export type Team = z.infer<typeof teamSchema>;

export type TeamColors = z.infer<typeof teamColorsSchema>;

export type Manager = z.infer<typeof managerSchema>;

export type City = z.infer<typeof citySchema>;

export type Venue = z.infer<typeof venueSchema>;

export type VenueCoordinates = z.infer<
  typeof venueCoordinatesSchema
>;

export type Tournament = z.infer<typeof tournamentSchema>;

export type PregameForm = z.infer<typeof pregameFormSchema>;

export type TeamResponse = z.infer<typeof teamResponseSchema>;

export type TeamsResponse = z.infer<typeof teamsResponseSchema>;