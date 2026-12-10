import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  afterEach
} from "vitest";

import {
  PlaywrightTransport
} from "../../src/transports/playwright.transport.js";

import {
  HttpError,
  TransportError
} from "../../src/client/errors.js";

import {
  createTestHttpServer,
  type TestHttpServer
} from "../helpers/http-server.js";

describe("PlaywrightTransport", () => {
  let server: TestHttpServer;
  let transport: PlaywrightTransport;

  beforeAll(async () => {
    server = await createTestHttpServer();
  });

  afterAll(async () => {
    await server.close();
  });

  beforeEach(() => {
    transport = new PlaywrightTransport({
      baseUrl: server.baseUrl,
      timeout: 10000
    });
  });

  afterEach(async () => {
    await transport.close();
  });

  // Successful requests

  it("retrieves JSON responses", async () => {
    const response = await transport.get("/success");

    expect(response).toEqual({
      success: true
    });
  });

  it("supports consecutive requests", async () => {
    const first = await transport.get("/success");
    const second = await transport.get("/success");

    expect(first).toEqual(second);
  });

  it("supports concurrent requests", async () => {
    const responses = await Promise.all([
      transport.get("/success"),
      transport.get("/success"),
      transport.get("/success")
    ]);

    expect(responses).toEqual([
      { success: true },
      { success: true },
      { success: true }
    ]);
  });

  // HTTP errors

  it.each([
    ["/forbidden", 403],
    ["/not-found", 404],
    ["/rate-limit", 429],
    ["/server-error", 500]
  ])(
    "handles HTTP errors: %s (%s)",
    async (path, status) => {
      await expect(
        transport.get(path)
      ).rejects.toMatchObject({
        name: "HttpError",
        status
      });
    }
  );

  it("throws HttpError instances", async () => {
    await expect(
      transport.get("/not-found")
    ).rejects.toBeInstanceOf(HttpError);
  });

  it("preserves the response URL", async () => {
    await expect(
      transport.get("/not-found")
    ).rejects.toMatchObject({
      url: `${server.baseUrl}/not-found`
    });
  });

  it("preserves Retry-After headers", async () => {
    await expect(
      transport.get("/rate-limit")
    ).rejects.toMatchObject({
      status: 429,
      retryAfter: "60"
    });
  });

  it("remains usable after HTTP errors", async () => {
    await expect(
      transport.get("/forbidden")
    ).rejects.toBeInstanceOf(HttpError);

    const response = await transport.get("/success");

    expect(response).toEqual({
      success: true
    });
  });

  // Invalid responses

  it("rejects invalid JSON responses", async () => {
    await expect(
      transport.get("/invalid-json")
    ).rejects.toBeInstanceOf(TransportError);
  });

  it("remains usable after invalid JSON", async () => {
    await expect(
      transport.get("/invalid-json")
    ).rejects.toBeInstanceOf(TransportError);

    expect(
      await transport.get("/success")
    ).toEqual({
      success: true
    });
  });

  // Timeouts

  it("handles navigation timeouts", async () => {
    const shortTimeoutTransport =
      new PlaywrightTransport({
        baseUrl: server.baseUrl,
        timeout: 1000
      });

    try {
      // Initialize the browser before testing navigation.
      await shortTimeoutTransport.get("/success");

      await expect(
        shortTimeoutTransport.get("/delayed")
      ).rejects.toMatchObject({
        name: "TransportError",
        cause: {
          name: "TimeoutError"
        }
      });
    } finally {
      await shortTimeoutTransport.close();
    }
  }, 15000);

  // Cancellation

  it("rejects previously aborted requests", async () => {
    const controller = new AbortController();

    controller.abort();

    await expect(
      transport.get("/success", {
        signal: controller.signal
      })
    ).rejects.toMatchObject({
      name: "AbortError"
    });
  });

  it("supports cancellation during requests", async () => {
    await transport.get("/success");

    const controller = new AbortController();

    const timer = setTimeout(() => {
      controller.abort();
    }, 200);

    try {
      await expect(
        transport.get("/delayed", {
          signal: controller.signal
        })
      ).rejects.toMatchObject({
        name: "AbortError"
      });
    } finally {
      clearTimeout(timer);
    }
  });

  it("remains usable after cancellation", async () => {
    await transport.get("/success");

    const controller = new AbortController();

    const timer = setTimeout(() => {
      controller.abort();
    }, 200);

    try {
      await expect(
        transport.get("/delayed", {
          signal: controller.signal
        })
      ).rejects.toMatchObject({
        name: "AbortError"
      });
    } finally {
      clearTimeout(timer);
    }

    expect(
      await transport.get("/success")
    ).toEqual({
      success: true
    });
  });

  it("supports cancellation during initialization", async () => {
    const controller = new AbortController();

    const request = transport.get("/success", {
      signal: controller.signal
    });

    controller.abort();

    await expect(request).rejects.toMatchObject({
      name: "AbortError"
    });

    expect(
      await transport.get("/success")
    ).toEqual({
      success: true
    });
  });

  // Lifecycle

  it("closes without initializing the browser", async () => {
    await expect(
      transport.close()
    ).resolves.toBeUndefined();
  });

  it("supports repeated close calls", async () => {
    await transport.get("/success");

    await expect(
      transport.close()
    ).resolves.toBeUndefined();

    await expect(
      transport.close()
    ).resolves.toBeUndefined();
  });

  it("rejects requests after closing", async () => {
    await transport.close();

    await expect(
      transport.get("/success")
    ).rejects.toBeInstanceOf(TransportError);
  });

  it("supports concurrent close calls", async () => {
    await transport.get("/success");

    await expect(
      Promise.all([
        transport.close(),
        transport.close()
      ])
    ).resolves.toEqual([
      undefined,
      undefined
    ]);
  });

  it("supports closing during initialization", async () => {
    const request = transport.get("/success");

    const assertion = expect(
      request
    ).rejects.toBeInstanceOf(TransportError);

    await transport.close();

    await assertion;
  });

  it("supports closing during active requests", async () => {
    await transport.get("/success");

    const request = transport.get("/delayed");

    const assertion = expect(
      request
    ).rejects.toBeInstanceOf(TransportError);

    await transport.close();

    await assertion;
  });

  // Configuration validation

  it.each([
    0,
    -1,
    NaN,
    Infinity
  ])(
    "rejects invalid timeout values: %s",
    timeout => {
      expect(() => {
        new PlaywrightTransport({ timeout });
      }).toThrow(RangeError);
    }
  );

  it.each([
    "ftp://localhost/api/v1",
    "file:///api/v1",
    "http://localhost/api/v1?query=test",
    "http://localhost/api/v1#fragment"
  ])(
    "rejects invalid base URLs: %s",
    baseUrl => {
      expect(() => {
        new PlaywrightTransport({ baseUrl });
      }).toThrow(RangeError);
    }
  );

  // Request path validation

  it.each([
    "success",
    "//example.com",
    "https://example.com",
    "/../success",
    "/../../success"
  ])(
    "rejects invalid request paths: %s",
    async path => {
      await expect(
        transport.get(path)
      ).rejects.toBeInstanceOf(RangeError);
    }
  );
});