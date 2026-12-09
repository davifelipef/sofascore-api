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
  championshipSearchFixture,
  multiSportSearchFixture,
  emptySearchFixture
} from "../fixtures/championship-search.fixture.js";

describe("Championship search", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(
      "/search/unique-tournaments/brasileirao",
      championshipSearchFixture
    );

    transport.register(
      "/search/unique-tournaments/premier%20league",
      multiSportSearchFixture
    );

    transport.register(
      "/search/unique-tournaments/xyzabc123",
      emptySearchFixture
    );
  });

  afterEach(async () => {
    await client.close();
  });

  it("should search championships by name", async () => {
    const results = await client.championships.search(
      "brasileirao"
    );

    expect(results).toHaveLength(2);
    expect(results.map(result => result.id)).toEqual([
      325,
      390
    ]);
  });

  it("should encode spaces in search queries", async () => {
    await client.championships.search("premier league");

    expect(transport.getRequests()).toEqual([
      "/search/unique-tournaments/premier%20league"
    ]);
  });

  it("should encode accented characters", async () => {
    transport.register(
      "/search/unique-tournaments/Brasileir%C3%A3o",
      championshipSearchFixture
    );

    await client.championships.search("Brasileirão");

    expect(transport.getRequests()).toEqual([
      "/search/unique-tournaments/Brasileir%C3%A3o"
    ]);
  });

  it("should trim search queries", async () => {
    await client.championships.search("  brasileirao  ");

    expect(transport.getRequests()).toEqual([
      "/search/unique-tournaments/brasileirao"
    ]);
  });

  it("should return championships from multiple sports", async () => {
    const results = await client.championships.search(
      "premier league"
    );

    expect(
      results.map(result => result.category.sport.slug)
    ).toEqual([
      "football",
      "cricket",
      "darts"
    ]);
  });

  it("should return an empty array when no results exist", async () => {
    const results = await client.championships.search(
      "xyzabc123"
    );

    expect(results).toEqual([]);
  });

  it.each(["", " ", "   ", "\t", "\n"])(
    "should reject empty search query: %j",
    async (query) => {
      await expect(
        client.championships.search(query)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it("should reject invalid responses", async () => {
    transport.register(
      "/search/unique-tournaments/invalid",
      {
        uniqueTournaments: "invalid"
      }
    );

    await expect(
      client.championships.search("invalid")
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.championships.search("unregistered")
    ).rejects.toBeInstanceOf(HttpError);
  });

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.championships.search("brasileirao", {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});