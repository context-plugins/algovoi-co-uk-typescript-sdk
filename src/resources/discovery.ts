import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import {
  discoveryResourcesResponseInternalSchema,
  type DiscoveryResourcesResponse,
} from "../models/discovery-resources-response.js";
import type { Servers } from "../servers.js";

/**
 * Resource discovery and manifest endpoints
 */
export class Discovery {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Bazaar-format resource catalog
   *
   * @remarks
   * Returns all 160 bench profiles in the Bazaar discovery shape (resource URL, accepts[],
   * metadata). Suitable for autonomous agents and x402 crawlers to enumerate the full surface.
   * Linked from .well-known/x402.json via discovery_url.
   *
   * @returns Resource catalog
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listResources(
    request: Discovery.ListResourcesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DiscoveryResourcesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAlgoVoiAgentTrustBenchDiscoveryApi("/discovery/resources"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "origin", value: request.origin, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: discoveryResourcesResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * x402 discovery manifest
   *
   * @remarks
   * Standard x402 well-known document. Points crawlers at /discovery/resources (discovery_url) and
   * the MCP server entry point.
   *
   * @returns x402 manifest
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  wellKnownX402(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAlgoVoiAgentTrustBenchDiscoveryApi("/.well-known/x402.json"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Discovery {
  export type ListResourcesRequest = {
    /** Optional CORS preflight origin (returned in Access-Control-Allow-Origin) */
    origin?: string;
  };
}
