import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { ap2CartRequestSchema, type Ap2CartRequest } from "../models/ap2-cart-request.js";
import { ap2CartResponseSchema, type Ap2CartResponse } from "../models/ap2-cart-response.js";
import { ap2ConfirmRequestInternalSchema, type Ap2ConfirmRequest } from "../models/ap2-confirm-request.js";
import { ap2ConfirmResponseSchema, type Ap2ConfirmResponse } from "../models/ap2-confirm-response.js";
import {
  ap2ExtensionsResponseSchema,
  type Ap2ExtensionsResponse,
} from "../models/ap2-extensions-response.js";
import { ap2IntentRequestSchema, type Ap2IntentRequest } from "../models/ap2-intent-request.js";
import { ap2IntentResponseSchema, type Ap2IntentResponse } from "../models/ap2-intent-response.js";
import { ap2PayRequestSchema, type Ap2PayRequest } from "../models/ap2-pay-request.js";
import { ap2PayResponseSchema, type Ap2PayResponse } from "../models/ap2-pay-response.js";
import { ap2StatusResponseSchema, type Ap2StatusResponse } from "../models/ap2-status-response.js";
import { ap2VerifyRequestSchema, type Ap2VerifyRequest } from "../models/ap2-verify-request.js";
import { ap2VerifyResponseSchema, type Ap2VerifyResponse } from "../models/ap2-verify-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import {
  tenantIdAp2VerifyV1Ap2VerifyPostSchema,
  type TenantIdAp2VerifyV1Ap2VerifyPost,
} from "../models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Ap2 {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * AP2 mandate verification
   *
   * @remarks
   * Verify an AP2 mandate credential submitted by a payer.
   *
   * The mandate dict must contain a ``signature`` field holding the JWT access token issued by POST
   * /ap2/confirm. The gateway verifies the JWT signature, checks that the tenant_id claim matches
   * the authenticated tenant, and confirms the token has not expired.
   *
   * Returns ``{"verified": true}`` on success.
   *
   * @returns Successful Response
   *
   * @throws {@link Ap2.Ap2VerifyV1Ap2VerifyPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  ap2VerifyV1Ap2VerifyPost(
    request: Ap2.Ap2VerifyV1Ap2VerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Ap2VerifyResponse, Ap2.Ap2VerifyV1Ap2VerifyPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/ap2/verify"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdAp2VerifyV1Ap2VerifyPostSchema)),
          },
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
        body: { kind: "json", value: request.body, schema: ap2VerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: ap2VerifyResponseSchema },
        errorFactory: Ap2.Ap2VerifyV1Ap2VerifyPostError,
      },
      options,
    );
  }

  /**
   * Confirm on-chain transaction; gateway verifies via facilitator and issues JWT
   *
   * @returns Successful Response
   *
   * @throws {@link Ap2.ConfirmPaymentAp2ConfirmPostError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmPaymentAp2ConfirmPost(
    request: Ap2.ConfirmPaymentAp2ConfirmPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Ap2ConfirmResponse, Ap2.ConfirmPaymentAp2ConfirmPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ap2/confirm"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdAp2VerifyV1Ap2VerifyPostSchema)),
          },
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
        body: { kind: "json", value: request.body, schema: ap2ConfirmRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: ap2ConfirmResponseSchema },
        errorFactory: Ap2.ConfirmPaymentAp2ConfirmPostError,
      },
      options,
    );
  }

  /**
   * Inspect AP2 mandate chain state by cart_id
   *
   * @returns Successful Response
   *
   * @throws {@link Ap2.GetStatusAp2StatusCartIdGetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStatusAp2StatusCartIdGet(
    request: Ap2.GetStatusAp2StatusCartIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<Ap2StatusResponse, Ap2.GetStatusAp2StatusCartIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ap2/status/{cart_id}"),
        auth: noneAuth,
        pathParams: [{ name: "cart_id", value: request.cartId, schema: s.string() }],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdAp2VerifyV1Ap2VerifyPostSchema)),
          },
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ap2StatusResponseSchema },
        errorFactory: Ap2.GetStatusAp2StatusCartIdGetError,
      },
      options,
    );
  }

  /**
   * Submit PaymentMandate; verify user_authorization and return crypto challenge
   *
   * @returns Successful Response
   *
   * @throws {@link Ap2.InitiatePaymentAp2PayPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  initiatePaymentAp2PayPost(
    request: Ap2.InitiatePaymentAp2PayPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Ap2PayResponse, Ap2.InitiatePaymentAp2PayPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ap2/pay"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdAp2VerifyV1Ap2VerifyPostSchema)),
          },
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
        body: { kind: "json", value: request.body, schema: ap2PayRequestSchema },
      },
      {
        success: { kind: "json", schema: ap2PayResponseSchema },
        errorFactory: Ap2.InitiatePaymentAp2PayPostError,
      },
      options,
    );
  }

  /**
   * List AP2 extensions supported by this gateway
   *
   * @remarks
   * Returns the AP2 extensions this gateway supports. Used by AP2 agents to discover available
   * payment methods (e.g. AlgoVoi crypto rails) before constructing a CartMandate.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExtensionsAp2ExtensionsGet(options?: RequestOptions): ApiPromise<Ap2ExtensionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ap2/extensions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ap2ExtensionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Submit a merchant-signed CartMandate, verified against an accepted IntentMandate
   *
   * @returns Successful Response
   *
   * @throws {@link Ap2.SubmitCartAp2CartPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitCartAp2CartPost(
    request: Ap2.SubmitCartAp2CartPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Ap2CartResponse, Ap2.SubmitCartAp2CartPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ap2/cart"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdAp2VerifyV1Ap2VerifyPostSchema)),
          },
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
        body: { kind: "json", value: request.body, schema: ap2CartRequestSchema },
      },
      {
        success: { kind: "json", schema: ap2CartResponseSchema },
        errorFactory: Ap2.SubmitCartAp2CartPostError,
      },
      options,
    );
  }

  /**
   * Submit an IntentMandate to open an AP2 shopping session
   *
   * @remarks
   * Receive an IntentMandate. If user_authorization is present (SD-JWT-VC), verification is
   * deferred to /pay where it binds to specific cart and payment hashes — at /intent stage we have
   * nothing concrete to bind to.
   *
   * Per spec: if intent is not user-signed, user_cart_confirmation_required MUST be True (otherwise
   * the agent could shop unilaterally without consent).
   *
   * @returns Successful Response
   *
   * @throws {@link Ap2.SubmitIntentAp2IntentPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitIntentAp2IntentPost(
    request: Ap2.SubmitIntentAp2IntentPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Ap2IntentResponse, Ap2.SubmitIntentAp2IntentPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ap2/intent"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdAp2VerifyV1Ap2VerifyPostSchema)),
          },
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
        body: { kind: "json", value: request.body, schema: ap2IntentRequestSchema },
      },
      {
        success: { kind: "json", schema: ap2IntentResponseSchema },
        errorFactory: Ap2.SubmitIntentAp2IntentPostError,
      },
      options,
    );
  }
}

export namespace Ap2 {
  export type Ap2VerifyV1Ap2VerifyPostRequest = {
    tenantId?: TenantIdAp2VerifyV1Ap2VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: Ap2VerifyRequest;
  };

  export class Ap2VerifyV1Ap2VerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<Ap2VerifyV1Ap2VerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ConfirmPaymentAp2ConfirmPostRequest = {
    tenantId?: TenantIdAp2VerifyV1Ap2VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: Ap2ConfirmRequest;
  };

  export class ConfirmPaymentAp2ConfirmPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmPaymentAp2ConfirmPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetStatusAp2StatusCartIdGetRequest = {
    cartId: string;
    tenantId?: TenantIdAp2VerifyV1Ap2VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetStatusAp2StatusCartIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetStatusAp2StatusCartIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type InitiatePaymentAp2PayPostRequest = {
    tenantId?: TenantIdAp2VerifyV1Ap2VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: Ap2PayRequest;
  };

  export class InitiatePaymentAp2PayPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<InitiatePaymentAp2PayPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SubmitCartAp2CartPostRequest = {
    tenantId?: TenantIdAp2VerifyV1Ap2VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: Ap2CartRequest;
  };

  export class SubmitCartAp2CartPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SubmitCartAp2CartPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SubmitIntentAp2IntentPostRequest = {
    tenantId?: TenantIdAp2VerifyV1Ap2VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: Ap2IntentRequest;
  };

  export class SubmitIntentAp2IntentPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SubmitIntentAp2IntentPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
