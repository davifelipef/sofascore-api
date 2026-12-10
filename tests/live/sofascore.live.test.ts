import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll
} from "vitest";

import {
  SofascoreClient,
  PlaywrightTransport
} from "../../src/index.js";

const baseUrl = process.env.SOFASCORE_TEST_BASE_URL;

describe.skipIf(!baseUrl)("Sofascore integration", () => {
  let client: SofascoreClient;

  const championshipId = 325;
  const seasonId = 87678;
  const teamId = 1963;
  const playerId = 973738;
  const matchId = 15235688;
  const upcomingMatchId = 16363717;

  beforeAll(() => {
    client = new SofascoreClient(
      new PlaywrightTransport({
        baseUrl: baseUrl!,
        timeout: 30000
      })
    );
  });

  afterAll(async () => {
    await client?.close();
  });

  it("retrieves a championship", async () => {
    const championship =
      await client.championships.get(championshipId);

    expect(championship.id).toBe(championshipId);
    expect(championship.category.sport.slug)
      .toBe("football");
  });

  it("searches championships", async () => {
    const championships =
      await client.championships.search("brasileirao");

    expect(
      championships.some(
        championship =>
          championship.id === championshipId
      )
    ).toBe(true);
  });

  it("retrieves championship seasons", async () => {
    const seasons =
      await client.seasons.list(championshipId);

    expect(
      seasons.some(season => season.id === seasonId)
    ).toBe(true);
  });

  it("retrieves championship rounds", async () => {
    const response = await client.rounds.list(
      championshipId,
      seasonId
    );

    expect(response.rounds).toHaveLength(38);
  });

  it("retrieves championship teams", async () => {
    const teams = await client.teams.list(
      championshipId,
      seasonId
    );

    expect(teams).toHaveLength(20);
  });

  it("retrieves team details", async () => {
    const response = await client.teams.get(teamId);

    expect(response.team.id).toBe(teamId);
  });

  it("retrieves team players", async () => {
    const players = await client.players.list(teamId);

    expect(players.length).toBeGreaterThan(0);
  });

  it("retrieves player details", async () => {
    const player = await client.players.get(playerId);

    expect(player.id).toBe(playerId);
  });

  it("retrieves match details", async () => {
    const match = await client.matches.get(matchId);

    expect(match.id).toBe(matchId);
    expect(match.status.type).toBe("finished");
  });

  it("retrieves matches by round", async () => {
    const response = await client.matches.listByRound(
      championshipId,
      seasonId,
      38
    );

    expect(response.events.length).toBeGreaterThan(0);

    expect(
      response.events.some(match => match.id === matchId)
    ).toBe(true);
  });

  it("retrieves previous matches", async () => {
    const response = await client.matches.listPrevious(
      championshipId,
      seasonId
    );

    expect(response.events.length).toBeGreaterThan(0);
    expect(typeof response.hasNextPage).toBe("boolean");
  });

  it("retrieves upcoming matches", async () => {
    const response = await client.matches.listUpcoming(
      17,
      96668
    );

    expect(response.events.length).toBeGreaterThan(0);
    expect(typeof response.hasNextPage).toBe("boolean");
  });

  it("retrieves confirmed lineups", async () => {
    const response =
      await client.matches.getLineups(matchId);

    expect(response.confirmed).toBe(true);
    expect(response.home.players.length)
      .toBeGreaterThanOrEqual(11);

    expect(response.away.players.length)
      .toBeGreaterThanOrEqual(11);
  });

  it("retrieves individual player statistics", async () => {
    const response =
      await client.matches.getLineups(matchId);

    const players = [
      ...response.home.players,
      ...response.away.players
    ];

    const participants = players.filter(
      entry =>
        (entry.statistics?.minutesPlayed ?? 0) > 0
    );

    expect(participants.length).toBeGreaterThan(0);
  });

  it("retrieves match statistics", async () => {
    const response =
      await client.matches.getStatistics(matchId);

    expect(
      response.statistics.some(
        period => period.period === "ALL"
      )
    ).toBe(true);
  });

  it("retrieves match incidents", async () => {
    const response =
      await client.matches.getIncidents(matchId);

    expect(response.incidents.length)
      .toBeGreaterThan(0);

    expect(
      response.incidents.some(
        incident => incident.incidentType === "goal"
      )
    ).toBe(true);
  });

  it("retrieves incidents for an upcoming match", async () => {
    const response =
      await client.matches.getIncidents(upcomingMatchId);

    expect(Array.isArray(response.incidents)).toBe(true);
  });
});