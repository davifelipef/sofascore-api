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
  roundsFixture
} from "../fixtures/round.fixture.js";

describe("Rounds", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const path =
    "/unique-tournament/325/season/87678/rounds";

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(path, roundsFixture);
  });

  afterEach(async () => {
    await client.close();
  });

  it("should list all rounds of a season", async () => {
    const result = await client.rounds.list(325, 87678);

    expect(result.rounds).toHaveLength(38);
    expect(result.rounds).toEqual(roundsFixture.rounds);
  });

  it("should return the current round", async () => {
    const result = await client.rounds.list(325, 87678);

    expect(result.currentRound?.round).toBe(38);
  });

  it("should request the correct endpoint", async () => {
    await client.rounds.list(325, 87678);

    expect(transport.getRequests()).toEqual([path]);
  });

  it("should support responses without a current round", async () => {
    transport.register(path, {
      rounds: [{ round: 1 }]
    });

    const result = await client.rounds.list(325, 87678);

    expect(result.currentRound).toBeUndefined();
    expect(result.rounds).toHaveLength(1);
  });

  it("should support empty round lists", async () => {
    transport.register(path, {
      rounds: []
    });

    const result = await client.rounds.list(325, 87678);

    expect(result.rounds).toEqual([]);
  });

  it("should reject invalid responses", async () => {
    transport.register(path, {
      rounds: [{ round: "invalid" }]
    });

    await expect(
      client.rounds.list(325, 87678)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.rounds.list(325, 999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid championship ID: %s",
    async (id) => {
      await expect(
        client.rounds.list(id, 87678)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid season ID: %s",
    async (id) => {
      await expect(
        client.rounds.list(325, id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.rounds.list(325, 87678, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});