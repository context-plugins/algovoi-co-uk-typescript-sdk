import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  challengeRequestAlgoVoiGatewayX402ApiSchema,
  type ChallengeRequestAlgoVoiGatewayX402Api,
} from "../models/challenge-request-algo-voi-gateway-x402-api.js";
import {
  challengeResponseAlgoVoiGatewayX402ApiSchema,
  type ChallengeResponseAlgoVoiGatewayX402Api,
} from "../models/challenge-response-algo-voi-gateway-x402-api.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import {
  verifyRequestAlgoVoiGatewayX402ApiSchema,
  type VerifyRequestAlgoVoiGatewayX402Api,
} from "../models/verify-request-algo-voi-gateway-x402-api.js";
import {
  verifyResponseAlgoVoiGatewayX402ApiSchema,
  type VerifyResponseAlgoVoiGatewayX402Api,
} from "../models/verify-response-algo-voi-gateway-x402-api.js";
import type { Servers } from "../servers.js";

export class X402 {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Challenge
   *
   * @remarks
   * Return payment instructions using per-resource price/network and per-tenant payout address.
   *
   * @returns Successful Response
   *
   * @throws {@link X402.ChallengeX402ChallengePostError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  challengeX402ChallengePost(
    request: X402.ChallengeX402ChallengePostRequest,
    options?: RequestOptions,
  ): ApiPromise<ChallengeResponseAlgoVoiGatewayX402Api, X402.ChallengeX402ChallengePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/x402/challenge"),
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
        body: { kind: "json", value: request.body, schema: challengeRequestAlgoVoiGatewayX402ApiSchema },
      },
      {
        success: { kind: "json", schema: challengeResponseAlgoVoiGatewayX402ApiSchema },
        errorFactory: X402.ChallengeX402ChallengePostError,
      },
      options,
    );
  }

  /**
   * Verify
   *
   * @remarks
   * Submit tx_id for verification using per-tenant payout address as expected receiver.
   *
   * @returns Successful Response
   *
   * @throws {@link X402.VerifyX402VerifyPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyX402VerifyPost(
    request: X402.VerifyX402VerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<VerifyResponseAlgoVoiGatewayX402Api, X402.VerifyX402VerifyPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/x402/verify"),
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
        body: { kind: "json", value: request.body, schema: verifyRequestAlgoVoiGatewayX402ApiSchema },
      },
      {
        success: { kind: "json", schema: verifyResponseAlgoVoiGatewayX402ApiSchema },
        errorFactory: X402.VerifyX402VerifyPostError,
      },
      options,
    );
  }
}

export namespace X402 {
  export type ChallengeX402ChallengePostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: ChallengeRequestAlgoVoiGatewayX402Api;
  };

  export class ChallengeX402ChallengePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ChallengeX402ChallengePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type VerifyX402VerifyPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: VerifyRequestAlgoVoiGatewayX402Api;
  };

  export class VerifyX402VerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyX402VerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
