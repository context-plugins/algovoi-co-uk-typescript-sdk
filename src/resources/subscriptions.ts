import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { subscriptionCreateInternalSchema, type SubscriptionCreate } from "../models/subscription-create.js";
import {
  subscriptionInvoiceResponseInternalSchema,
  type SubscriptionInvoiceResponse,
} from "../models/subscription-invoice-response.js";
import { subscriptionResponseSchema, type SubscriptionResponse } from "../models/subscription-response.js";
import { subscriptionUpdateInternalSchema, type SubscriptionUpdate } from "../models/subscription-update.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { bodySchema, type Body } from "../models/unions/body.js";
import {
  statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema,
  type StatusMySubscriptionsV1RecurrMeSubscriptionsGet,
} from "../models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Subscriptions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Cancel Subscription Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost(
    request: Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/subscriptions/{subscription_id}/cancel"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => bodySchema)) },
      },
      {
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError,
      },
      options,
    );
  }

  /**
   * Create Subscription Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubscriptionEndpointV1SubscriptionsPost(
    request: Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostRequest,
    options?: RequestOptions,
  ): ApiPromise<SubscriptionResponse, Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/subscriptions"),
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
        body: { kind: "json", value: request.body, schema: subscriptionCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError,
      },
      options,
    );
  }

  /**
   * Get Subscription Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet(
    request: Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/subscriptions/{subscription_id}"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError,
      },
      options,
    );
  }

  /**
   * List Subscription Invoices Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet(
    request: Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionInvoiceResponse[],
    Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/subscriptions/{subscription_id}/invoices"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => subscriptionInvoiceResponseInternalSchema)) },
        errorFactory:
          Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError,
      },
      options,
    );
  }

  /**
   * List Subscriptions Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptionsEndpointV1SubscriptionsGet(
    request: Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SubscriptionResponse[], Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/subscriptions"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => subscriptionResponseSchema)) },
        errorFactory: Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError,
      },
      options,
    );
  }

  /**
   * Pause Subscription Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost(
    request: Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/subscriptions/{subscription_id}/pause"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError,
      },
      options,
    );
  }

  /**
   * Resume Subscription Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost(
    request: Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/subscriptions/{subscription_id}/resume"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError,
      },
      options,
    );
  }

  /**
   * Update Subscription Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch(
    request: Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/subscriptions/{subscription_id}"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: subscriptionUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError,
      },
      options,
    );
  }
}

export namespace Subscriptions {
  export type CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostRequest = {
    subscriptionId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body?: Body;
  };

  export class CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type CreateSubscriptionEndpointV1SubscriptionsPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: SubscriptionCreate;
  };

  export class CreateSubscriptionEndpointV1SubscriptionsPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubscriptionEndpointV1SubscriptionsPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetRequest = {
    subscriptionId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest = {
    subscriptionId: string;
    /** @default 50 */
    limit?: number;
    /** @default 0 */
    offset?: number;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export const listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequestSchema: Schema<ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest> =
    s.lazySchema(() =>
      s.object<ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest>({
        subscriptionId: s.string(),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        tenantId: s.optional(s.lazy(() => tenantIdSchema)),
        xTenantId: s.optional(s.lazy(() => xTenantIdSchema)),
        authorization: s.optional(s.lazy(() => authorizationSchema)),
      }),
    );

  export class ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type ListSubscriptionsEndpointV1SubscriptionsGetRequest = {
    /** Filter by status */
    status?: StatusMySubscriptionsV1RecurrMeSubscriptionsGet;
    /** @default 50 */
    limit?: number;
    /** @default 0 */
    offset?: number;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export const listSubscriptionsEndpointV1SubscriptionsGetRequestSchema: Schema<ListSubscriptionsEndpointV1SubscriptionsGetRequest> =
    s.lazySchema(() =>
      s.object<ListSubscriptionsEndpointV1SubscriptionsGetRequest>({
        status: s.optional(s.lazy(() => statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        tenantId: s.optional(s.lazy(() => tenantIdSchema)),
        xTenantId: s.optional(s.lazy(() => xTenantIdSchema)),
        authorization: s.optional(s.lazy(() => authorizationSchema)),
      }),
    );

  export class ListSubscriptionsEndpointV1SubscriptionsGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionsEndpointV1SubscriptionsGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostRequest = {
    subscriptionId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostRequest = {
    subscriptionId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchRequest = {
    subscriptionId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: SubscriptionUpdate;
  };

  export class UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }
}
