import {
  chromium,
  type Browser,
  type BrowserContext,
  type Page
} from "playwright";

import type {
  Transport,
  RequestOptions
} from "../client/transport.js";

import {
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT
} from "../client/constants.js";

import {
  HttpError,
  TransportError
} from "../client/errors.js";

export interface PlaywrightTransportOptions {
  baseUrl?: string;
  timeout?: number;
  headless?: boolean;
}

export class PlaywrightTransport implements Transport {
  private readonly baseUrl: string;
  private readonly timeout: number;
  private readonly headless: boolean;

  private browser: Browser | undefined;
  private context: BrowserContext | undefined;

  private initialization: Promise<BrowserContext> | undefined;
  private closing: Promise<void> | undefined;

  private closed = false;

  constructor(options: PlaywrightTransportOptions = {}) {
    const baseUrl = new URL(
      options.baseUrl ?? DEFAULT_BASE_URL
    );

    if (
      baseUrl.protocol !== "https:" &&
      baseUrl.protocol !== "http:"
    ) {
      throw new RangeError(
        "Base URL must use HTTP or HTTPS."
      );
    }

    if (baseUrl.search || baseUrl.hash) {
      throw new RangeError(
        "Base URL must not contain a query or fragment."
      );
    }

    this.baseUrl = baseUrl.href.replace(/\/+$/, "");
    this.timeout = options.timeout ?? DEFAULT_TIMEOUT;
    this.headless = options.headless ?? true;

    if (
      !Number.isFinite(this.timeout) ||
      this.timeout <= 0
    ) {
      throw new RangeError(
        "Timeout must be a positive finite number."
      );
    }
  }

  private async initialize(): Promise<BrowserContext> {
    const browser = await chromium.launch({
      headless: this.headless,
      timeout: this.timeout
    });

    this.browser = browser;

    try {
      const context = await browser.newContext();

      this.context = context;

      return context;
    } catch (error) {
      await browser.close().catch(() => undefined);

      this.browser = undefined;

      throw error;
    }
  }

  private async getContext(): Promise<BrowserContext> {
    if (this.closed) {
      throw new TransportError(
        "Transport is closed."
      );
    }

    if (this.context) {
      return this.context;
    }

    this.initialization ??= this.initialize();

    try {
      return await this.initialization;
    } catch (error) {
      this.initialization = undefined;

      throw new TransportError(
        "Failed to initialize browser.",
        { cause: error }
      );
    }
  }

  private buildUrl(path: string): string {
    if (
      !path.startsWith("/") ||
      path.startsWith("//")
    ) {
      throw new RangeError(
        "Request path must be a relative API path."
      );
    }

    const url = new URL(`${this.baseUrl}${path}`);

    if (!url.href.startsWith(`${this.baseUrl}/`)) {
      throw new RangeError(
        "Request path must remain within the base URL."
      );
    }

    return url.href;
  }

  async get(
    path: string,
    options?: RequestOptions
  ): Promise<unknown> {
    if (this.closed) {
      throw new TransportError(
        "Transport is closed."
      );
    }

    const signal = options?.signal;

    signal?.throwIfAborted();

    const url = this.buildUrl(path);

    let page: Page | undefined;

    const abort = (): void => {
      if (page) {
        void page.close().catch(() => undefined);
      }
    };

    try {
      const context = await this.getContext();

      signal?.throwIfAborted();

      if (this.closed) {
        throw new TransportError(
          "Transport is closed."
        );
      }

      page = await context.newPage();

      signal?.addEventListener("abort", abort, {
        once: true
      });

      signal?.throwIfAborted();

      const response = await page.goto(url, {
        waitUntil: "domcontentloaded",
        timeout: this.timeout
      });

      signal?.throwIfAborted();

      if (!response) {
        throw new TransportError(
          `No response received from: ${url}`
        );
      }

      if (!response.ok()) {
        throw new HttpError(
          response.status(),
          response.url(),
          response.headers()["retry-after"]
        );
      }

      const data: unknown = await response.json();

      signal?.throwIfAborted();

      return data;
    } catch (error) {
      signal?.throwIfAborted();

      if (
        error instanceof HttpError ||
        error instanceof TransportError
      ) {
        throw error;
      }

      throw new TransportError(
        `Request failed: ${url}`,
        { cause: error }
      );
    } finally {
      signal?.removeEventListener("abort", abort);

      if (page) {
        await page.close().catch(() => undefined);
      }
    }
  }

  async close(): Promise<void> {
    this.closed = true;

    this.closing ??= this.dispose();

    await this.closing;
  }

  private async dispose(): Promise<void> {
    try {
      if (this.initialization) {
        await this.initialization.catch(
          () => undefined
        );
      }

      if (this.browser) {
        await this.browser.close();
      }
    } finally {
      this.context = undefined;
      this.browser = undefined;
      this.initialization = undefined;
    }
  }
}