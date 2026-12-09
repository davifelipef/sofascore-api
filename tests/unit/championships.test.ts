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
  championshipFixture
} from "../fixtures/championship.fixture.js";

describe("Championships", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(
      "/unique-tournament/325",
      championshipFixture
    );
  });

  afterEach(async () => {
    await client.close();
  });

  it("should retrieve a championship by ID", async () => {
    const championship = await client.championships.get(325);

    expect(championship.id).toBe(325);

    expect(championship.name).toBe(
      "Campeonato Brasileiro Série A"
    );
  });

  it("should request the correct endpoint", async () => {
    await client.championships.get(325);

    expect(transport.getRequests()).toEqual([
      "/unique-tournament/325"
    ]);
  });

  it("should return the championship category", async () => {
    const championship = await client.championships.get(325);

    expect(championship.category.id).toBe(13);
    expect(championship.category.name).toBe("Brazil");
  });

  it("should return the championship sport", async () => {
    const championship = await client.championships.get(325);

    expect(championship.category.sport.id).toBe(1);
    expect(championship.category.sport.name).toBe("Football");
  });

  it("should preserve additional properties", async () => {
    const championship = await client.championships.get(325);

    expect(championship.titleHolder).toEqual({
      id: 5981,
      name: "Flamengo"
    });
  });

  it("should reject invalid responses", async () => {
    transport.register("/unique-tournament/325", {
      uniqueTournament: {
        id: "invalid"
      }
    });

    await expect(
      client.championships.get(325)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.championships.get(999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid championship ID: %s",
    async (id) => {
      await expect(
        client.championships.get(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.championships.get(325, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});