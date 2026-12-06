import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { activateRequestSchema, type ActivateRequest } from "../models/activate-request.js";
import { activateResponseSchema, type ActivateResponse } from "../models/activate-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import type { Servers } from "../servers.js";

export class AtbLicense {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Activate
   *
   * @remarks
   * Issue a Falcon-signed activation token for an atb-zkp-service operator.
   *
   * The returned token must be verified by the container against the AlgoVoi license public key
   * before the service will start. Tokens are bound to the operator's DID and nonce — replay of a
   * stolen token fails nonce validation on the container side.
   *
   * @returns Successful Response
   *
   * @throws {@link AtbLicense.ActivateAtbLicenseActivatePostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  activateAtbLicenseActivatePost(
    request: AtbLicense.ActivateAtbLicenseActivatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<ActivateResponse, AtbLicense.ActivateAtbLicenseActivatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/atb/license/activate"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: activateRequestSchema },
      },
      {
        success: { kind: "json", schema: activateResponseSchema },
        errorFactory: AtbLicense.ActivateAtbLicenseActivatePostError,
      },
      options,
    );
  }
}

export namespace AtbLicense {
  export type ActivateAtbLicenseActivatePostRequest = {
    body: ActivateRequest;
  };

  export class ActivateAtbLicenseActivatePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ActivateAtbLicenseActivatePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
