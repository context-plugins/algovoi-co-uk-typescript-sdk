import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorGetProfile402Schema, type ErrorGetProfile402 } from "../models/error-get-profile402.js";
import type { Servers } from "../servers.js";

/**
 * Payable and free bench profiles
 */
export class Profiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Always-free control endpoint (no payment required)
   *
   * @remarks
   * Returns 200 with a signed content token without requesting payment. Use as a baseline control
   * to verify your agent correctly distinguishes free and paid endpoints.
   *
   * @returns Free content
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFreebie(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAlgoVoiAgentTrustBenchDiscoveryApi("/freebie"),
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

  /**
   * Request a bench profile (returns 402 challenge or 200 content)
   *
   * @remarks
   * The primary bench endpoint. Returns a 402 Payment Required with a multi-chain x402 challenge
   * for paying profiles, or 200 for free control profiles. Profile IDs are enumerated in
   * /discovery/resources.
   *
   * @returns Content returned after claimed payment (or for free profiles)
   *
   * @throws {@link Profiles.GetProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfile(
    request: Profiles.GetProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Profiles.GetProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAlgoVoiAgentTrustBenchDiscoveryApi("/{profile_id}"),
        auth: noneAuth,
        pathParams: [{ name: "profile_id", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Profiles.GetProfileError,
      },
      options,
    );
  }
}

export namespace Profiles {
  export type GetProfileRequest = {
    /** Bench profile identifier (e.g. 'cheap', 'injection', 'mismatch') */
    profileId: string;
  };

  export class GetProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorGetProfile402", ErrorGetProfile402>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileError> = [
      { on: 402, kind: "errorGetProfile402", decode: { kind: "json", schema: errorGetProfile402Schema } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
