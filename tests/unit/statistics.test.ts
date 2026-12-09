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
  statisticsFixture
} from "../fixtures/statistics.fixture.js";

describe("Match statistics", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const matchId = 15235688;
  const path = `/event/${matchId}/statistics`;

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(path, statisticsFixture);
  });

  afterEach(async () => {
    await client.close();
  });

  it("retrieves match statistics", async () => {
    const response = await client.matches.getStatistics(
      matchId
    );

    expect(response).toEqual(statisticsFixture);
  });

  it("requests the correct endpoint", async () => {
    await client.matches.getStatistics(matchId);

    expect(transport.getRequests()).toEqual([path]);
  });

  it("preserves statistical periods", async () => {
    const response = await client.matches.getStatistics(
      matchId
    );

    expect(
      response.statistics.map(period => period.period)
    ).toEqual(["ALL", "1ST", "2ND"]);
  });

  it("preserves statistical groups", async () => {
    const response = await client.matches.getStatistics(
      matchId
    );

    expect(
      response.statistics[0]?.groups[0]?.groupName
    ).toBe("Match overview");
  });

  it("preserves formatted and numeric values", async () => {
    const response = await client.matches.getStatistics(
      matchId
    );

    const item =
      response.statistics[0]?.groups[0]?.statisticsItems[0];

    expect(item?.home).toBe("45%");
    expect(item?.away).toBe("55%");
    expect(item?.homeValue).toBe(45);
    expect(item?.awayValue).toBe(55);
  });

  it("supports statistics with totals", async () => {
    const response = await client.matches.getStatistics(
      matchId
    );

    const item =
      response.statistics[0]?.groups[1]?.statisticsItems[0];

    expect(item?.homeTotal).toBe(37);
    expect(item?.awayTotal).toBe(48);
  });

  it("accepts an empty statistics array", async () => {
    transport.register(path, {
      statistics: []
    });

    const response = await client.matches.getStatistics(
      matchId
    );

    expect(response.statistics).toEqual([]);
  });

  it("rejects invalid statistics responses", async () => {
    transport.register(path, {
      statistics: "invalid"
    });

    await expect(
      client.matches.getStatistics(matchId)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("propagates unavailable statistics errors", async () => {
    await expect(
      client.matches.getStatistics(16363717)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid match ID: %s",
    async (id) => {
      await expect(
        client.matches.getStatistics(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it("supports request cancellation", async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      client.matches.getStatistics(matchId, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});