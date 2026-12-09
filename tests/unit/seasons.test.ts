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
  seasonsFixture
} from "../fixtures/season.fixture.js";

describe("Seasons", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const path = "/unique-tournament/325/seasons";

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(path, seasonsFixture);
  });

  afterEach(async () => {
    await client.close();
  });

  it("should list championship seasons", async () => {
    const seasons = await client.seasons.list(325);

    expect(seasons).toEqual(seasonsFixture.seasons);
  });

  it("should request the correct endpoint", async () => {
    await client.seasons.list(325);

    expect(transport.getRequests()).toEqual([path]);
  });

  it("should support seasons spanning multiple years", async () => {
    const seasons = await client.seasons.list(325);

    expect(
      seasons.find(season => season.id === 27591)?.year
    ).toBe("20/21");
  });

  it("should support optional coverage information", async () => {
    const seasons = await client.seasons.list(325);

    expect(seasons[0]?.seasonCoverageInfo).toEqual({});
    expect(seasons[1]?.seasonCoverageInfo).toBeUndefined();
  });

  it("should return an empty array when no seasons exist", async () => {
    transport.register(path, {
      seasons: []
    });

    expect(
      await client.seasons.list(325)
    ).toEqual([]);
  });

  it("should reject invalid responses", async () => {
    transport.register(path, {
      seasons: [
        {
          id: "invalid",
          name: "Invalid season",
          year: 2026
        }
      ]
    });

    await expect(
      client.seasons.list(325)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.seasons.list(999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid championship ID: %s",
    async (id) => {
      await expect(
        client.seasons.list(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.seasons.list(325, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});