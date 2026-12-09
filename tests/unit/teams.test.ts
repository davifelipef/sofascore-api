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
  teamFixture,
  teamsFixture
} from "../fixtures/team.fixture.js";

describe("Teams", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const getPath = "/team/1963";

  const listPath =
    "/unique-tournament/325/season/87678/teams";

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(getPath, teamFixture);
    transport.register(listPath, teamsFixture);
  });

  afterEach(async () => {
    await client.close();
  });

  it("should retrieve a team", async () => {
    const result = await client.teams.get(1963);

    expect(result.team.id).toBe(1963);
    expect(result.team.name).toBe("Palmeiras");
  });

  it("should preserve pregame form information", async () => {
    const result = await client.teams.get(1963);

    expect(result.pregameForm?.position).toBe(2);
    expect(result.pregameForm?.avgRating).toBe("6.95");
  });

  it("should retrieve manager information", async () => {
    const result = await client.teams.get(1963);

    expect(result.team.manager?.name).toBe("Abel Ferreira");
  });

  it("should retrieve venue information", async () => {
    const result = await client.teams.get(1963);

    expect(result.team.venue?.capacity).toBe(43713);
  });

  it("should support negative foundation timestamps", async () => {
    const result = await client.teams.get(1963);

    expect(
      result.team.foundationDateTimestamp
    ).toBe(-1746748800);
  });

  it("should list championship teams", async () => {
    const teams = await client.teams.list(325, 87678);

    expect(teams).toEqual(teamsFixture.teams);
  });

  it("should request the correct endpoints", async () => {
    await client.teams.get(1963);
    await client.teams.list(325, 87678);

    expect(transport.getRequests()).toEqual([
      getPath,
      listPath
    ]);
  });

  it("should support empty team lists", async () => {
    transport.register(listPath, {
      teams: []
    });

    expect(
      await client.teams.list(325, 87678)
    ).toEqual([]);
  });

  it("should reject invalid team responses", async () => {
    transport.register(getPath, {
      team: { id: "invalid" }
    });

    await expect(
      client.teams.get(1963)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should reject invalid team lists", async () => {
    transport.register(listPath, {
      teams: "invalid"
    });

    await expect(
      client.teams.list(325, 87678)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.teams.get(999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid IDs: %s",
    async (id) => {
      await expect(
        client.teams.get(id)
      ).rejects.toBeInstanceOf(RangeError);

      await expect(
        client.teams.list(id, 87678)
      ).rejects.toBeInstanceOf(RangeError);

      await expect(
        client.teams.list(325, id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toHaveLength(0);
    }
  );

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.teams.get(1963, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });

    await expect(
      client.teams.list(325, 87678, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});