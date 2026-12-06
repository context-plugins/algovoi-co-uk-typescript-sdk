import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  hostedAuthConfirmRequestInternalSchema,
  type HostedAuthConfirmRequest,
} from "../models/hosted-auth-confirm-request.js";
import {
  hostedAuthConfirmResponseSchema,
  type HostedAuthConfirmResponse,
} from "../models/hosted-auth-confirm-response.js";
import {
  hostedAuthResolveResponseSchema,
  type HostedAuthResolveResponse,
} from "../models/hosted-auth-resolve-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { idempotencyKeySchema, type IdempotencyKey } from "../models/unions/idempotency-key.js";
import type { Servers } from "../servers.js";

export class RecurringHostedAuth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Confirm hosted-auth signing token + activate authority
   *
   * @remarks
   * Called by recurr.algovoi.co.uk after the customer's wallet has signed and the on-chain
   * transaction has landed. Fires a sanctions screen on the wallet address (pre-activation gate)
   * and writes authority_signed + authority_confirmed audit-chain events. Idempotent: re-confirms
   * with the same on_chain_address return 200 with the existing row; mismatched address returns
   * 409.
   *
   * @returns Successful Response
   *
   * @throws {@link RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmTokenV1RecurringAuthTokenConfirmPost(
    request: RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    HostedAuthConfirmResponse,
    RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/auth/{token}/confirm"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "Idempotency-Key",
            value: request.idempotencyKey,
            schema: s.optional(s.lazy(() => idempotencyKeySchema)),
          },
        ],
        body: { kind: "json", value: request.body, schema: hostedAuthConfirmRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: hostedAuthConfirmResponseSchema },
        errorFactory: RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError,
      },
      options,
    );
  }

  /**
   * Resolve hosted-auth signing token
   *
   * @remarks
   * Public endpoint consumed by recurr.algovoi.co.uk to render the Authority Summary Card. Returns
   * 410 Gone in constant time for any not-found / expired / consumed token to prevent enumeration.
   *
   * @returns Successful Response
   *
   * @throws {@link RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resolveTokenV1RecurringAuthTokenGet(
    request: RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetRequest,
    options?: RequestOptions,
  ): ApiPromise<HostedAuthResolveResponse, RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/recurring/auth/{token}"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: hostedAuthResolveResponseSchema },
        errorFactory: RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError,
      },
      options,
    );
  }
}

export namespace RecurringHostedAuth {
  export type ConfirmTokenV1RecurringAuthTokenConfirmPostRequest = {
    token: string;
    idempotencyKey?: IdempotencyKey;
    body: HostedAuthConfirmRequest;
  };

  export class ConfirmTokenV1RecurringAuthTokenConfirmPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmTokenV1RecurringAuthTokenConfirmPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ResolveTokenV1RecurringAuthTokenGetRequest = {
    token: string;
  };

  export class ResolveTokenV1RecurringAuthTokenGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ResolveTokenV1RecurringAuthTokenGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
