import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import {
  sessionStatusResponseSchema,
  type SessionStatusResponse,
} from "../models/session-status-response.js";
import { tokenRequestInternalSchema, type TokenRequest } from "../models/token-request.js";
import { tokenResponseSchema, type TokenResponse } from "../models/token-response.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class AgentAuth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Exchange Atb Cert
   *
   * @remarks
   * Exchange an ATB ZKP certificate for an agent session token.
   *
   * Requires normal API key auth (X-Tenant-Id + Authorization: Bearer ) for this request only. The
   * returned token is used for all subsequent calls within the session.
   *
   * @returns Successful Response
   *
   * @throws {@link AgentAuth.ExchangeAtbCertAuthTokenPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exchangeAtbCertAuthTokenPost(
    request: AgentAuth.ExchangeAtbCertAuthTokenPostRequest,
    options?: RequestOptions,
  ): ApiPromise<TokenResponse, AgentAuth.ExchangeAtbCertAuthTokenPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/token"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: tokenRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: tokenResponseSchema },
        errorFactory: AgentAuth.ExchangeAtbCertAuthTokenPostError,
      },
      options,
    );
  }

  /**
   * Session Status
   *
   * @remarks
   * Return spend vs cap for a live agent session token.
   *
   * Pass the session token as `Authorization: Bearer `. This endpoint does NOT require X-Tenant-Id
   * — the tenant_id is read from the token claims. Returns 401 if the token is invalid or expired.
   *
   * @returns Successful Response
   *
   * @throws {@link AgentAuth.SessionStatusAuthTokenStatusGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sessionStatusAuthTokenStatusGet(
    request: AgentAuth.SessionStatusAuthTokenStatusGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SessionStatusResponse, AgentAuth.SessionStatusAuthTokenStatusGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/auth/token/status"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: sessionStatusResponseSchema },
        errorFactory: AgentAuth.SessionStatusAuthTokenStatusGetError,
      },
      options,
    );
  }
}

export namespace AgentAuth {
  export type ExchangeAtbCertAuthTokenPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: TokenRequest;
  };

  export class ExchangeAtbCertAuthTokenPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ExchangeAtbCertAuthTokenPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SessionStatusAuthTokenStatusGetRequest = {
    authorization?: Authorization;
  };

  export class SessionStatusAuthTokenStatusGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SessionStatusAuthTokenStatusGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
