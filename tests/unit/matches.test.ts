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
  matchResponseFixture,
  roundMatchesFixture,
  previousMatchesFixture,
  upcomingMatchesFixture,
  emptyMatchesFixture
} from "../fixtures/match.fixture.js";

describe("Matches", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const basePath =
    "/unique-tournament/17/season/96668/events";

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(
      "/event/16363717",
      matchResponseFixture
    );

    transport.register(
      `${basePath}/round/15`,
      roundMatchesFixture
    );

    transport.register(
      `${basePath}/last/0`,
      previousMatchesFixture
    );

    transport.register(
      `${basePath}/next/0`,
      upcomingMatchesFixture
    );

    transport.register(
      `${basePath}/next/1`,
      emptyMatchesFixture
    );
  });

  afterEach(async () => {
    await client.close();
  });

  it("retrieves an individual match", async () => {
    const match = await client.matches.get(16363717);

    expect(match).toEqual(matchResponseFixture.event);
  });

  it("requests the correct individual match endpoint", async () => {
    await client.matches.get(16363717);

    expect(transport.getRequests()).toEqual([
      "/event/16363717"
    ]);
  });

  it("retrieves home and away teams", async () => {
    const match = await client.matches.get(16363717);

    expect(match.homeTeam.id).toBe(44);
    expect(match.awayTeam.id).toBe(34);
  });

  it("retrieves championship and season information", async () => {
    const match = await client.matches.get(16363717);

    expect(match.tournament.uniqueTournament?.id).toBe(17);
    expect(match.season?.id).toBe(96668);
  });

  it("retrieves venue information", async () => {
    const match = await client.matches.get(16363717);

    expect(match.venue?.name).toBe("Anfield");
  });

  it("accepts empty scores for upcoming matches", async () => {
    const match = await client.matches.get(16363717);

    expect(match.homeScore.current).toBeUndefined();
    expect(match.awayScore.current).toBeUndefined();
  });

  it("retrieves matches by round", async () => {
    const response = await client.matches.listByRound(
      17,
      96668,
      15
    );

    expect(response).toEqual(roundMatchesFixture);
  });

  it("requests the correct round endpoint", async () => {
    await client.matches.listByRound(17, 96668, 15);

    expect(transport.getRequests()).toEqual([
      `${basePath}/round/15`
    ]);
  });

  it("accepts matches without venue information", async () => {
    const response = await client.matches.listByRound(
      17,
      96668,
      15
    );

    expect(response.events[0]?.venue).toBeUndefined();
  });

  it("retrieves previous matches", async () => {
    const response = await client.matches.listPrevious(
      17,
      96668
    );

    expect(response).toEqual(previousMatchesFixture);
  });

  it("retrieves finished match scores", async () => {
    const response = await client.matches.listPrevious(
      17,
      96668
    );

    const match = response.events[0];

    expect(match?.status.type).toBe("finished");
    expect(match?.homeScore.current).toBe(2);
    expect(match?.awayScore.current).toBe(1);
    expect(match?.winnerCode).toBe(1);
  });

  it("requests the correct previous matches endpoint", async () => {
    await client.matches.listPrevious(17, 96668);

    expect(transport.getRequests()).toEqual([
      `${basePath}/last/0`
    ]);
  });

  it("retrieves upcoming matches", async () => {
    const response = await client.matches.listUpcoming(
      17,
      96668
    );

    expect(response).toEqual(upcomingMatchesFixture);
  });

  it("requests the correct upcoming matches endpoint", async () => {
    await client.matches.listUpcoming(17, 96668);

    expect(transport.getRequests()).toEqual([
      `${basePath}/next/0`
    ]);
  });

  it("preserves pagination information", async () => {
    const response = await client.matches.listUpcoming(
      17,
      96668
    );

    expect(response.hasNextPage).toBe(true);
  });

  it("supports subsequent pages", async () => {
    await client.matches.listUpcoming(17, 96668, 1);

    expect(transport.getRequests()).toEqual([
      `${basePath}/next/1`
    ]);
  });

  it("supports empty match lists", async () => {
    const response = await client.matches.listUpcoming(
      17,
      96668,
      1
    );

    expect(response.events).toEqual([]);
    expect(response.hasNextPage).toBe(false);
  });

  it("preserves additional response properties", async () => {
    transport.register("/event/16363717", {
      event: {
        ...matchResponseFixture.event,
        experimentalField: "preserved"
      }
    });

    const match = await client.matches.get(16363717);

    expect(match.experimentalField).toBe("preserved");
  });

  it("rejects invalid individual match responses", async () => {
    transport.register("/event/16363717", {
      event: {}
    });

    await expect(
      client.matches.get(16363717)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("rejects invalid match list responses", async () => {
    transport.register(`${basePath}/next/0`, {
      events: "invalid"
    });

    await expect(
      client.matches.listUpcoming(17, 96668)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("propagates HTTP errors", async () => {
    await expect(
      client.matches.get(999999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid match ID: %s",
    async (id) => {
      await expect(
        client.matches.get(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid championship ID: %s",
    async (id) => {
      await expect(
        client.matches.listUpcoming(id, 96668)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid season ID: %s",
    async (id) => {
      await expect(
        client.matches.listPrevious(17, id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid round: %s",
    async (round) => {
      await expect(
        client.matches.listByRound(17, 96668, round)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it.each([-1, 1.5, NaN, Infinity])(
    "rejects invalid page: %s",
    async (page) => {
      await expect(
        client.matches.listUpcoming(17, 96668, page)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it("supports request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.matches.listUpcoming(
        17,
        96668,
        0,
        { signal: controller.signal }
      )
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});