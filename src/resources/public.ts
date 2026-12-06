import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import type { Servers } from "../servers.js";

export class Public {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Public Cancel Commit
   *
   * @returns Successful Response
   *
   * @throws {@link Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publicCancelCommitSubscriptionCancelSecretCancelPost(
    request: Public.PublicCancelCommitSubscriptionCancelSecretCancelPostRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/subscription/{cancel_secret}/cancel"),
        auth: noneAuth,
        pathParams: [{ name: "cancel_secret", value: request.cancelSecret, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError,
      },
      options,
    );
  }

  /**
   * Public Cancel Page
   *
   * @remarks
   * Public page — single-use cancel link given to customer at signup. GET shows a confirmation
   * page; POST commits the cancellation.
   *
   * @returns Successful Response
   *
   * @throws {@link Public.PublicCancelPageSubscriptionCancelSecretCancelGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publicCancelPageSubscriptionCancelSecretCancelGet(
    request: Public.PublicCancelPageSubscriptionCancelSecretCancelGetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Public.PublicCancelPageSubscriptionCancelSecretCancelGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/subscription/{cancel_secret}/cancel"),
        auth: noneAuth,
        pathParams: [{ name: "cancel_secret", value: request.cancelSecret, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: Public.PublicCancelPageSubscriptionCancelSecretCancelGetError,
      },
      options,
    );
  }
}

export namespace Public {
  export type PublicCancelCommitSubscriptionCancelSecretCancelPostRequest = {
    cancelSecret: string;
  };

  export class PublicCancelCommitSubscriptionCancelSecretCancelPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PublicCancelCommitSubscriptionCancelSecretCancelPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PublicCancelPageSubscriptionCancelSecretCancelGetRequest = {
    cancelSecret: string;
  };

  export class PublicCancelPageSubscriptionCancelSecretCancelGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PublicCancelPageSubscriptionCancelSecretCancelGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
