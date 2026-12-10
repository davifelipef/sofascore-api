import {
  createServer,
  type Server,
  type ServerResponse
} from "node:http";

import type { AddressInfo } from "node:net";

export interface TestHttpServer {
  baseUrl: string;
  close(): Promise<void>;
}

function sendJson(
  response: ServerResponse,
  status: number,
  data: unknown,
  headers: Record<string, string> = {}
): void {
  response.writeHead(status, {
    "Content-Type": "application/json",
    ...headers
  });

  response.end(JSON.stringify(data));
}

export async function createTestHttpServer():
  Promise<TestHttpServer> {

  const server: Server = createServer(
    (request, response) => {
      switch (request.url) {
        case "/api/v1/success":
          sendJson(response, 200, {
            success: true
          });
          break;

        case "/api/v1/forbidden":
          sendJson(response, 403, {
            error: "Forbidden"
          });
          break;

        case "/api/v1/not-found":
          sendJson(response, 404, {
            error: "Not found"
          });
          break;

        case "/api/v1/rate-limit":
          sendJson(
            response,
            429,
            { error: "Too many requests" },
            { "Retry-After": "60" }
          );
          break;

        case "/api/v1/server-error":
          sendJson(response, 500, {
            error: "Internal server error"
          });
          break;

        case "/api/v1/invalid-json":
          response.writeHead(200, {
            "Content-Type": "application/json"
          });

          response.end("{invalid json");
          break;

        case "/api/v1/delayed": {
          const timer = setTimeout(() => {
            sendJson(response, 200, {
              delayed: true
            });
          }, 3000);

          response.once("close", () => {
            clearTimeout(timer);
          });

          break;
        }

        default:
          sendJson(response, 404, {
            error: "Unknown endpoint"
          });
      }
    }
  );

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);

    server.listen(0, "127.0.0.1", () => {
      server.removeListener("error", reject);
      resolve();
    });
  });

  const address = server.address() as AddressInfo;

  return {
    baseUrl:
      `http://127.0.0.1:${address.port}/api/v1`,

    async close(): Promise<void> {
      await new Promise<void>((resolve, reject) => {
        server.close(error => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });

        server.closeAllConnections();
      });
    }
  };
}