import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from "vitest";

import { z } from "zod";

import { SofascoreClient } from "../../src/client/client.js";

import {
  HttpError,
  TransportError,
  ValidationError
} from "../../src/client/errors.js";

import { MockTransport } from "../mocks/mock-transport.js";

const championshipSchema = z.object({
  id: z.number(),
  name: z.string()
});

describe("SofascoreClient", () => {
  let transport: MockTransport;
  let client: SofascoreClient;

  beforeEach(() => {
    transport = new MockTransport();
    client = new SofascoreClient(transport);
  });

  afterEach(async () => {
    await client.close();
  });

  it("should retrieve and validate a response", async () => {
    transport.register("/championship", {
      id: 325,
      name: "Brasileirão Série A"
    });

    const result = await client.request(
      "/championship",
      championshipSchema
    );

    expect(result).toEqual({
      id: 325,
      name: "Brasileirão Série A"
    });
  });

  it("should request the correct endpoint", async () => {
    transport.register("/championship", {
      id: 325,
      name: "Brasileirão Série A"
    });

    await client.request(
      "/championship",
      championshipSchema
    );

    expect(transport.getRequests()).toEqual([
      "/championship"
    ]);
  });

  it("should reject invalid responses", async () => {
    transport.register("/championship", {
      id: "invalid",
      name: "Brasileirão Série A"
    });

    await expect(
      client.request("/championship", championshipSchema)
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it("should propagate HTTP errors", async () => {
    await expect(
      client.request("/nonexistent", championshipSchema)
    ).rejects.toBeInstanceOf(HttpError);
  });

  it("should support request cancellation", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      client.request("/championship", championshipSchema, {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });

  it("should release transport resources", async () => {
    await client.close();

    await expect(
      client.request("/championship", championshipSchema)
    ).rejects.toBeInstanceOf(TransportError);
  });
});