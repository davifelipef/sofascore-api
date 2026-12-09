import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from "vitest";

import { SofascoreClient } from "../../src/client/client.js";

import {
  HttpError,
  ValidationError
} from "../../src/client/errors.js";

import { MockTransport } from "../mocks/mock-transport.js";

import {
  finishedLineupsFixture,
  upcomingLineupsFixture
} from "../fixtures/lineup.fixture.js";

describe("Match lineups", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const finishedId = 15235688;
  const upcomingId = 16363717;

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(
      `/event/${finishedId}/lineups`,
      finishedLineupsFixture
    );

    transport.register(
      `/event/${upcomingId}/lineups`,
      upcomingLineupsFixture
    );
  });

  afterEach(async () => {
    await client.close();
  });

  it("retrieves confirmed lineups", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    expect(response).toEqual(finishedLineupsFixture);
    expect(response.confirmed).toBe(true);
  });

  it("requests the correct endpoint", async () => {
    await client.matches.getLineups(finishedId);

    expect(transport.getRequests()).toEqual([
      `/event/${finishedId}/lineups`
    ]);
  });

  it("retrieves team formations", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    expect(response.home.formation).toBe("3-4-2-1");
  });

  it("retrieves individual player statistics", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    const statistics =
      response.home.players[0]?.statistics;

    expect(statistics?.minutesPlayed).toBe(90);
    expect(statistics?.saves).toBe(2);
    expect(statistics?.rating).toBe(6.6);
  });

  it("accepts negative performance metrics", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    expect(
      response.home.players[0]?.statistics?.goalsPrevented
    ).toBe(-0.6487);
  });

  it("preserves rating versions", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    expect(
      response.home.players[0]?.statistics?.ratingVersions
    ).toEqual({
      original: 6.6,
      alternative: 6.5
    });
  });

  it("distinguishes unused substitutes", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    const substitute = response.home.players[1];

    expect(substitute?.substitute).toBe(true);
    expect(substitute?.statistics).toBeDefined();

    expect(
      substitute?.statistics?.minutesPlayed
    ).toBeUndefined();
  });

  it("retrieves missing players", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    expect(
      response.home.missingPlayers?.[0]?.player.id
    ).toBe(925124);
  });

  it("retrieves kit colors", async () => {
    const response = await client.matches.getLineups(
      finishedId
    );

    expect(
      response.home.playerColor?.primary
    ).toBe("cc0000");
  });

  it("retrieves predicted lineups", async () => {
    const response = await client.matches.getLineups(
      upcomingId
    );

    expect(response.confirmed).toBe(false);
    expect(response).toEqual(upcomingLineupsFixture);
  });

  it("accepts players without match statistics", async () => {
    const response = await client.matches.getLineups(
      upcomingId
    );

    expect(
      response.home.players[0]?.statistics
    ).toBeUndefined();
  });

  it("retrieves season rating information", async () => {
    const response = await client.matches.getLineups(
      upcomingId
    );

    const player = response.home.players[0];

    expect(player?.avgRating).toBe(7.05);

    expect(
      player?.seasonRatingBreakdown?.goalkeeping?.savesPerGame
    ).toBe(2.86);
  });

  it("rejects invalid lineup responses", async () => {
    transport.register(`/event/${finishedId}/lineups`, {
      confirmed: true,
      home: {},
      away: {}
    });

    await expect(
      client.matches.getLineups(finishedId)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("propagates HTTP errors", async () => {
    await expect(
      client.matches.getLineups(999999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid match ID: %s",
    async (id) => {
      await expect(
        client.matches.getLineups(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it("supports request cancellation", async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      client.matches.getLineups(finishedId, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});