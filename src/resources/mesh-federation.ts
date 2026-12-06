import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { provisionRequestSchema, type ProvisionRequest } from "../models/provision-request.js";
import type { Servers } from "../servers.js";

export class MeshFederation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Info
   *
   * @remarks
   * Unauthenticated liveness probe the installer hits before provisioning.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  infoSuiteStoreMeshFedInfoGet(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/suite-store/mesh-fed/info"),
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
   * Provision
   *
   * @remarks
   * Return ``{cert_b64, kid, expires_at, namespace, wheelhouse_hint}`` for a valid customer
   * licence.
   *
   * 403 if the licence is missing/expired/revoked/not entitled; 502 if fulfilment is unreachable.
   * Rate-limited by the gateway's global per-IP limiter; the licence check is the real control.
   *
   * @returns Successful Response
   *
   * @throws {@link MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  provisionSuiteStoreMeshFedProvisionPost(
    request: MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/suite-store/mesh-fed/provision"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: provisionRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError,
      },
      options,
    );
  }
}

export namespace MeshFederation {
  export type ProvisionSuiteStoreMeshFedProvisionPostRequest = {
    body: ProvisionRequest;
  };

  export class ProvisionSuiteStoreMeshFedProvisionPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ProvisionSuiteStoreMeshFedProvisionPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
