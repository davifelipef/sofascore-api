export { SofascoreClient } from "./client/client.js";

export { Championships } from "./endpoints/championships.js";

export type {
  Transport,
  RequestOptions
} from "./client/transport.js";

export type {
  Sport,
  Category,
  Championship,
  ChampionshipResponse,
  ChampionshipSearchResponse
} from "./types/championship.js";

export {
  SofascoreError,
  HttpError,
  TransportError,
  ValidationError
} from "./client/errors.js";

export { Seasons } from "./endpoints/seasons.js";
export { Rounds } from "./endpoints/rounds.js";

export type {
  Season,
  SeasonsResponse
} from "./types/season.js";

export type {
  Round,
  RoundsResponse
} from "./types/round.js";

export { Teams } from "./endpoints/teams.js";
export { Players } from "./endpoints/players.js";

export type {
  Country,
  MarketValue,
  FieldTranslations
} from "./types/common.js";

export type {
  Team,
  TeamColors,
  Manager,
  City,
  Venue,
  VenueCoordinates,
  Tournament,
  PregameForm,
  TeamResponse,
  TeamsResponse
} from "./types/team.js";

export type {
  Player,
  PlayerResponse,
  PlayersResponse
} from "./types/player.js";

export { Matches } from "./endpoints/matches.js";

export type {
  Match,
  MatchStatus,
  MatchScore,
  MatchTime,
  MatchTournament,
  MatchVenue,
  MatchResponse,
  MatchesResponse
} from "./types/match.js";

export type {
  KitColor,
  KitColors
} from "./types/common.js";

export type {
  PlayerStatistics
} from "./types/player-statistics.js";

export type {
  SeasonRatingCategory,
  SeasonRatingBreakdown,
  LineupPlayer,
  MissingPlayer,
  TeamLineup,
  LineupsResponse
} from "./types/lineup.js";

export type {
  StatisticItem,
  StatisticGroup,
  StatisticPeriod,
  StatisticsResponse
} from "./types/statistics.js";

export type {
  Incident,
  IncidentsResponse
} from "./types/incident.js";

export {
  PlaywrightTransport
} from "./transports/playwright.transport.js";

export type {
  PlaywrightTransportOptions
} from "./transports/playwright.transport.js";