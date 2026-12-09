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
  playerFixture,
  playersFixture
} from "../fixtures/player.fixture.js";

describe("Players", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const getPath = "/player/973738";
  const listPath = "/team/1963/players";

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(getPath, playerFixture);
    transport.register(listPath, playersFixture);
  });

  afterEach(async () => {
    await client.close();
  });

  it("should retrieve a player", async () => {
    const player = await client.players.get(973738);

    expect(player.id).toBe(973738);
    expect(player.name).toBe("Carlos Miguel");
  });

  it("should retrieve the player's team", async () => {
    const player = await client.players.get(973738);

    expect(player.team?.id).toBe(1963);
    expect(player.team?.name).toBe("Palmeiras");
  });

  it("should preserve jersey and shirt number types", async () => {
    const player = await client.players.get(973738);

    expect(player.jerseyNumber).toBe("1");
    expect(player.shirtNumber).toBe(1);
  });

  it("should retrieve detailed positions", async () => {
    const player = await client.players.get(973738);

    expect(player.position).toBe("G");
    expect(player.positionsDetailed).toEqual(["GK"]);
  });

  it("should retrieve market value information", async () => {
    const player = await client.players.get(973738);

    expect(player.proposedMarketValueRaw).toEqual({
      value: 9800000,
      currency: "EUR"
    });
  });

  it("should list and unwrap team players", async () => {
    const players = await client.players.list(1963);

    expect(players).toEqual(
      playersFixture.players.map(entry => entry.player)
    );
  });

  it("should support optional player properties", async () => {
    const players = await client.players.list(1963);

    const carlosMiguel = players.find(
      player => player.id === 973738
    );

    const vitorRoque = players.find(
      player => player.id === 1150391
    );

    expect(carlosMiguel?.weight).toBeUndefined();
    expect(vitorRoque?.weight).toBe(76);
  });

  it("should support players without a team or market value", async () => {
    transport.register(getPath, {
      player: {
        id: 973738,
        name: "Carlos Miguel",
        slug: "carlos-miguel"
      }
    });

    const player = await client.players.get(973738);

    expect(player.team).toBeUndefined();
    expect(player.proposedMarketValueRaw).toBeUndefined();
  });

  it("should request the correct endpoints", async () => {
    await client.players.get(973738);
    await client.players.list(1963);

    expect(transport.getRequests()).toEqual([
      getPath,
      listPath
    ]);
  });

  it("should support empty player lists", async () => {
    transport.register(listPath, {
      players: []
    });

    expect(
      await client.players.list(1963)
    ).toEqual([]);
  });

  it("should reject invalid player responses", async () => {
    transport.register(getPath, {
      player: { id: "invalid" }
    });

    await expect(
      client.players.get(973738)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should reject invalid player lists", async () => {
    transport.register(listPath, {
      players: [{ invalid: true }]
    });

    await expect(
      client.players.list(1963)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.players.get(999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid IDs: %s",
    async (id) => {
      await expect(
        client.players.get(id)
      ).rejects.toBeInstanceOf(RangeError);

      await expect(
        client.players.list(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.players.get(973738, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });

    await expect(
      client.players.list(1963, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});