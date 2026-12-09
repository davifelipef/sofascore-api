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
  incidentsFixture,
  emptyIncidentsFixture
} from "../fixtures/incident.fixture.js";

describe("Match incidents", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  const finishedId = 15235688;
  const upcomingId = 16363717;

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);

    transport.register(
      `/event/${finishedId}/incidents`,
      incidentsFixture
    );

    transport.register(
      `/event/${upcomingId}/incidents`,
      emptyIncidentsFixture
    );
  });

  afterEach(async () => {
    await client.close();
  });

  it("retrieves match incidents", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    expect(response).toEqual(incidentsFixture);
  });

  it("requests the correct endpoint", async () => {
    await client.matches.getIncidents(finishedId);

    expect(transport.getRequests()).toEqual([
      `/event/${finishedId}/incidents`
    ]);
  });

  it("accepts incidents without IDs", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const period = response.incidents.find(
      incident => incident.incidentType === "period"
    );

    expect(period?.id).toBeUndefined();
    expect(period?.text).toBe("FT");
  });

  it("retrieves player cards", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const card = response.incidents.find(
      incident => incident.incidentClass === "yellow"
    );

    expect(card?.player?.id).toBe(261687);
    expect(card?.rescinded).toBe(false);
  });

  it("retrieves manager cards", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const card = response.incidents.find(
      incident => incident.incidentClass === "red"
    );

    expect(card?.manager?.id).toBe(123956);
    expect(card?.player).toBeUndefined();
  });

  it("accepts negative incident times", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const card = response.incidents.find(
      incident => incident.incidentClass === "red"
    );

    expect(card?.time).toBe(-5);
    expect(card?.benchTime).toBe(58);
  });

  it("retrieves substitutions", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const substitution = response.incidents.find(
      incident => incident.incidentType === "substitution"
    );

    expect(substitution?.playerIn?.id).toBe(261687);
    expect(substitution?.playerOut?.id).toBe(981452);
  });

  it("retrieves stoppage time", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const stoppage = response.incidents.find(
      incident => incident.incidentType === "injuryTime"
    );

    expect(stoppage?.length).toBe(6);
  });

  it("retrieves goal incidents", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const goal = response.incidents.find(
      incident => incident.incidentType === "goal"
    );

    expect(goal?.incidentClass).toBe("ownGoal");
    expect(goal?.player?.id).toBe(981452);
  });

  it("retrieves VAR decisions", async () => {
    const response = await client.matches.getIncidents(
      finishedId
    );

    const decision = response.incidents.find(
      incident => incident.incidentType === "varDecision"
    );

    expect(decision?.confirmed).toBe(true);
  });

  it("accepts matches without incidents", async () => {
    const response = await client.matches.getIncidents(
      upcomingId
    );

    expect(response.incidents).toEqual([]);
  });

  it("preserves kit colors without incidents", async () => {
    const response = await client.matches.getIncidents(
      upcomingId
    );

    expect(
      response.away?.playerColor?.primary
    ).toBe("f4f330");
  });

  it("preserves unknown incident types", async () => {
    transport.register(
      `/event/${finishedId}/incidents`,
      {
        incidents: [
          {
            incidentType: "futureIncidentType",
            time: 30,
            additionalData: true
          }
        ]
      }
    );

    const response = await client.matches.getIncidents(
      finishedId
    );

    expect(
      response.incidents[0]?.incidentType
    ).toBe("futureIncidentType");

    expect(
      response.incidents[0]?.additionalData
    ).toBe(true);
  });

  it("rejects invalid incident responses", async () => {
    transport.register(
      `/event/${finishedId}/incidents`,
      {
        incidents: [{}]
      }
    );

    await expect(
      client.matches.getIncidents(finishedId)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("propagates HTTP errors", async () => {
    await expect(
      client.matches.getIncidents(999999999)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "rejects invalid match ID: %s",
    async (id) => {
      await expect(
        client.matches.getIncidents(id)
      ).rejects.toBeInstanceOf(RangeError);

      expect(transport.getRequests()).toEqual([]);
    }
  );

  it("supports request cancellation", async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      client.matches.getIncidents(finishedId, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });
});