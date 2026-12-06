import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Servers } from "../servers.js";

export class Bazaar {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Discovery Resources
   *
   * @remarks
   * Return the Bazaar-shaped list of x402-payable resources on this facilitator. See module
   * docstring for schema + scope.
   *
   * The Agent Trust Bench has its own Bazaar surface at
   * https://agent-trust-bench.algovoi.co.uk/discovery/resources since the bench was extracted to
   * its own service on VM4 (2026-05-09). This gateway's catalog is now scoped to tenant resources
   * only; bench resources are advertised by the bench's own discovery endpoint as the canonical
   * source. A `related_facilitators` hint points Bazaar crawlers at the bench so cross-facilitator
   * discovery still works.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  discoveryResourcesDiscoveryResourcesGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/discovery/resources"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }
}
