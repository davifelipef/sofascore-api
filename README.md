# Sofascore API

[![CI](https://github.com/davifelipef/sofascore-api/actions/workflows/ci.yml/badge.svg)](https://github.com/davifelipef/sofascore-api/actions/workflows/ci.yml)
![License](https://img.shields.io/badge/license-MIT-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22%20%7C%2024-339933?logo=node.js&logoColor=white)

An unofficial, open-source TypeScript library for accessing publicly
available sports data from Sofascore.

## About

Sofascore API provides a simple, modular, and strongly typed
interface for accessing sports data through a unified API.

The project was initially conceived as a data provider for Chapéu,
a fantasy football application, but is developed as an independent
library that can be integrated into other projects.

Although the initial focus is football, the architecture is designed
to support additional sports in the future.

## Features

- Strongly typed TypeScript responses.
- Runtime data validation with Zod.
- Modular and extensible architecture.
- Abstract transport layer.
- Playwright-based transport implementation.
- Browser and context reuse.
- Concurrent request support.
- Request cancellation through AbortSignal.
- Configurable navigation timeouts.
- Structured error handling.
- Automated unit and integration tests.
- ECMAScript module (ESM) support.

## Supported Resources

- [x] Championship discovery
- [x] Seasons and rounds
- [x] Teams and squads
- [x] Player profiles
- [x] Match schedules and results
- [ ] Standings
- [x] Match lineups
- [x] Match statistics
- [x] Individual player statistics
- [x] Match incidents
- [x] Automated testing
- [x] API documentation

## Requirements

- Node.js 22 or later (recommended)
- npm
- Chromium installed through Playwright

## Installation

### Install from npm

```bash
npm install sofascore-api
```

Install the Chromium browser required by the Playwright transport:

```bash
npx playwright install chromium
```

### Install from Source

Clone the repository:

```bash
git clone https://github.com/davifelipef/sofascore-api.git
cd sofascore-api
```

Install the dependencies:

```bash
npm install
```

Install the Chromium browser:

```bash
npx playwright install chromium
```

Build the library:

```bash
npm run build
```

## Quick Start

```typescript
import { SofascoreClient, PlaywrightTransport } from "sofascore-api";

const client = new SofascoreClient(new PlaywrightTransport());

try {
  const championships = await client.championships.search("Brasileirão");

  console.log(championships);
} finally {
  await client.close();
}
```

Always close the client when it is no longer needed to release
the browser and its associated resources.

## API Reference

### Championships

Discover championships and retrieve their details.

| Method                        | Description                    |
| ----------------------------- | ------------------------------ |
| `championships.get(id)`       | Retrieve championship details. |
| `championships.search(query)` | Search championships by name.  |

```typescript
const championship = await client.championships.get(325);

const championships = await client.championships.search("Premier League");
```

Championship searches may return results from different sports.

To retrieve football championships only:

```typescript
const footballChampionships = championships.filter(
  (championship) => championship.category.sport.slug === "football",
);
```

### Seasons

Retrieve the available seasons of a championship.

| Method                         | Description                 |
| ------------------------------ | --------------------------- |
| `seasons.list(championshipId)` | Retrieve available seasons. |

```typescript
const seasons = await client.seasons.list(325);
```

### Rounds

Retrieve the rounds of a championship season.

| Method                                  | Description                                              |
| --------------------------------------- | -------------------------------------------------------- |
| `rounds.list(championshipId, seasonId)` | Retrieve available rounds and current round information. |

```typescript
const response = await client.rounds.list(325, 87678);

console.log(response.currentRound);
console.log(response.rounds);
```

### Teams

Retrieve team information and championship participants.

| Method                                 | Description                                            |
| -------------------------------------- | ------------------------------------------------------ |
| `teams.get(teamId)`                    | Retrieve team details.                                 |
| `teams.list(championshipId, seasonId)` | Retrieve teams participating in a championship season. |

```typescript
const response = await client.teams.get(1963);

console.log(response.team);

const teams = await client.teams.list(325, 87678);
```

### Players

Retrieve player profiles and team squads.

| Method                  | Description                              |
| ----------------------- | ---------------------------------------- |
| `players.get(playerId)` | Retrieve player details.                 |
| `players.list(teamId)`  | Retrieve players associated with a team. |

```typescript
const player = await client.players.get(973738);

const squad = await client.players.list(1963);
```

### Matches

Retrieve match details, schedules, results, lineups,
statistics, and incidents.

| Method                                                  | Description                              |
| ------------------------------------------------------- | ---------------------------------------- |
| `matches.get(matchId)`                                  | Retrieve match details.                  |
| `matches.listByRound(championshipId, seasonId, round)`  | Retrieve matches from a specific round.  |
| `matches.listPrevious(championshipId, seasonId, page?)` | Retrieve previous matches.               |
| `matches.listUpcoming(championshipId, seasonId, page?)` | Retrieve upcoming matches.               |
| `matches.getLineups(matchId)`                           | Retrieve confirmed or predicted lineups. |
| `matches.getStatistics(matchId)`                        | Retrieve collective match statistics.    |
| `matches.getIncidents(matchId)`                         | Retrieve match incidents.                |

#### Match Details

```typescript
const match = await client.matches.get(15235688);

console.log(match.homeTeam.name);
console.log(match.awayTeam.name);
console.log(match.status.description);
console.log(match.homeScore.current);
console.log(match.awayScore.current);
```

#### Matches by Round

```typescript
const response = await client.matches.listByRound(325, 87678, 38);

console.log(response.events);
```

#### Previous and Upcoming Matches

```typescript
const previous = await client.matches.listPrevious(325, 87678, 0);

const upcoming = await client.matches.listUpcoming(17, 96668, 0);

console.log(previous.events);
console.log(previous.hasNextPage);

console.log(upcoming.events);
console.log(upcoming.hasNextPage);
```

Pagination starts at zero.

The `hasNextPage` property indicates whether additional pages
are available.

#### Match Lineups

```typescript
const lineups = await client.matches.getLineups(15235688);

console.log(lineups.confirmed);
console.log(lineups.home.formation);
console.log(lineups.home.players);
console.log(lineups.away.players);
```

Lineups may be confirmed or predicted, depending on the
match status and data availability.

#### Individual Player Statistics

Individual player statistics are available through match lineups
when provided by the data source.

```typescript
const lineups = await client.matches.getLineups(15235688);

const players = [...lineups.home.players, ...lineups.away.players];

for (const entry of players) {
  console.log({
    player: entry.player.name,
    minutesPlayed: entry.statistics?.minutesPlayed,
    rating: entry.statistics?.rating,
    goals: entry.statistics?.goals,
    assists: entry.statistics?.goalAssist,
  });
}
```

Individual statistics may include:

- Minutes played
- Player ratings
- Goals and assists
- Expected goals (xG)
- Expected assists (xA)
- Shots
- Passes
- Dribbles
- Tackles
- Interceptions
- Duels
- Fouls
- Saves
- Goals prevented
- Ball carries

Available statistics may vary between matches, championships,
players, and coverage levels.

#### Match Statistics

```typescript
const response = await client.matches.getStatistics(15235688);

for (const period of response.statistics) {
  console.log(period.period);

  for (const group of period.groups) {
    console.log(group.groupName);

    for (const item of group.statisticsItems) {
      console.log(item.name, item.home, item.away);
    }
  }
}
```

Statistics are organized into periods, groups, and individual
statistical items.

#### Match Incidents

```typescript
const response = await client.matches.getIncidents(15235688);

for (const incident of response.incidents) {
  console.log({
    type: incident.incidentType,
    minute: incident.time,
  });
}
```

Match incidents may include:

- Goals
- Yellow and red cards
- Substitutions
- VAR decisions
- Period markers
- Injury time

## Transport Configuration

The Playwright transport supports the following configuration
options:

```typescript
const transport = new PlaywrightTransport({
  baseUrl: "https://www.sofascore.com/api/v1",
  timeout: 30000,
  headless: true,
});

const client = new SofascoreClient(transport);
```

| Option     | Default                            | Description                                            |
| ---------- | ---------------------------------- | ------------------------------------------------------ |
| `baseUrl`  | `https://www.sofascore.com/api/v1` | Base API URL.                                          |
| `timeout`  | `30000`                            | Browser launch and navigation timeout in milliseconds. |
| `headless` | `true`                             | Run Chromium without a graphical interface.            |

The browser is initialized lazily when the first request
is performed.

A single browser and browser context are reused throughout
the transport lifecycle. Each request uses a separate page,
which is closed after the request completes.

## Request Cancellation

All resource methods accept optional request options containing
an AbortSignal.

```typescript
const controller = new AbortController();

const request = client.championships.get(325, {
  signal: controller.signal,
});

controller.abort();

try {
  await request;
} catch (error) {
  console.error(error);
}
```

Cancellation does not permanently close the transport.
The client can continue to perform subsequent requests.

## Error Handling

The library provides a structured error hierarchy.

| Error             | Description                                         |
| ----------------- | --------------------------------------------------- |
| `SofascoreError`  | Base library error.                                 |
| `HttpError`       | Unsuccessful HTTP response.                         |
| `TransportError`  | Browser, network, timeout, or JSON parsing failure. |
| `ValidationError` | Response incompatible with the expected schema.     |

Invalid method arguments may also result in a `RangeError`.

```typescript
import { HttpError, TransportError, ValidationError } from "sofascore-api";

try {
  const match = await client.matches.get(15235688);

  console.log(match);
} catch (error) {
  if (error instanceof HttpError) {
    console.error("HTTP status:", error.status);
    console.error("Request URL:", error.url);
    console.error("Retry-After:", error.retryAfter);
  } else if (error instanceof ValidationError) {
    console.error("Invalid response:", error.cause);
  } else if (error instanceof TransportError) {
    console.error("Transport failure:", error.message);
  } else {
    throw error;
  }
}
```

The transport does not automatically retry failed requests.

## Custom Transports

The transport layer is abstracted through the `Transport`
interface, allowing alternative implementations without
modifying the client or its resources.

```typescript
interface RequestOptions {
  signal?: AbortSignal;
}

interface Transport {
  get(path: string, options?: RequestOptions): Promise<unknown>;

  close(): Promise<void>;
}
```

Custom implementations can be passed directly to the client:

```typescript
const client = new SofascoreClient(customTransport);
```

This architecture enables alternative data sources, caching
strategies, local fixtures, and specialized testing environments
while preserving the same public client interface.

## Runtime Validation

All resource responses are validated at runtime using Zod.

Known response fields are strongly typed, while additional
fields returned by the data source are preserved.

This approach provides type safety without unnecessarily
discarding information from the original response.

Optional fields may be absent depending on the resource,
match status, sport, or available data coverage.

## Architecture

The library separates resource definitions, response schemas,
TypeScript types, transport implementations, and shared utilities.

```text
src/
├── client/
├── endpoints/
├── schemas/
├── transports/
├── types/
├── utils/
└── index.ts
```

The architecture is designed to support additional resources,
sports, and transport implementations without requiring
significant changes to existing components.

## Technology Stack

- TypeScript
- Node.js
- Playwright
- Zod
- Vitest

## Testing

The project includes unit tests, local transport integration
tests, and optional live integration tests.

| Test suite                        | Tests |
| --------------------------------- | ----: |
| Unit tests                        |   202 |
| Local transport integration tests |    37 |
| Live integration tests            |    17 |
| Total                             |   256 |

### Unit and Local Integration Tests

```bash
npm test
```

These tests do not depend on external services.

### Watch Mode

```bash
npm run test:watch
```

### Live Integration Tests

Live integration tests are excluded from the default test suite
and must be explicitly enabled.

Configure `SOFASCORE_TEST_BASE_URL` with an authorized,
compatible API base URL.

Then execute:

```bash
npm run test:live
```

Live tests depend on external data availability and may require
updates as the underlying data source evolves.

### Build

```bash
npm run build
```

### Type Checking

```bash
npm run typecheck
```

## Roadmap

Potential future improvements include:

- Championship standings.
- Additional sports.
- Additional statistical resources.
- Additional championship discovery methods.
- Configurable request throttling.
- Optional caching strategies.
- Alternative transport implementations.
- Expanded documentation and examples.

## Development Status

The project is currently in its initial public release (v0.1.0).

The initial football resources and transport implementation
have been validated through automated tests, including
live integration tests.

The library follows Semantic Versioning. Breaking changes
may occur during the 0.x development cycle.

As the underlying data source is unofficial and may change
without notice, compatibility cannot be guaranteed indefinitely.

## Responsible Usage

This library is intended for responsible, low-volume data access.

Users should:

- Respect applicable terms of service and laws.
- Obtain authorization where required.
- Avoid unnecessary or excessive requests.
- Reuse previously retrieved data whenever appropriate.
- Respect rate limits and access restrictions.
- Close client instances when they are no longer needed.

## Disclaimer

This is an unofficial, independently developed project.
It is not affiliated with, endorsed by, or sponsored by Sofascore.

This library is not an official Sofascore SDK and does not
provide access to an officially supported public API.

All third-party data, trademarks, and associated content remain
subject to their respective owners' rights.

The MIT license applies to the source code of this library,
not to third-party data accessed through it.

Users are responsible for complying with applicable terms of
service and laws when using this library.

## License

MIT

Copyright (c) 2026 Davi Felipe Ferreira Lopes Rodrigues
