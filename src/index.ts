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