import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  authorityConfirmRequestInternalSchema,
  type AuthorityConfirmRequest,
} from "../models/authority-confirm-request.js";
import {
  authorityCreateResponseSchema,
  type AuthorityCreateResponse,
} from "../models/authority-create-response.js";
import { authorityCreateInternalSchema, type AuthorityCreate } from "../models/authority-create.js";
import { authorityResponseSchema, type AuthorityResponse } from "../models/authority-response.js";
import {
  authorityResumeRequestSchema,
  type AuthorityResumeRequest,
} from "../models/authority-resume-request.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { pullCreateInternalSchema, type PullCreate } from "../models/pull-create.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import {
  statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema,
  type StatusMySubscriptionsV1RecurrMeSubscriptionsGet,
} from "../models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.js";
import { subscriptionIdSchema, type SubscriptionId } from "../models/unions/subscription-id.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Recurring {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Confirm Authority Endpoint
   *
   * @remarks
   * Mark an authority active after on-chain landing.
   *
   * The tenant calls this once they (or the AlgoVoi widget) has confirmed the customer's signed
   * transaction group landed on-chain. ``on_chain_address`` carries the chain-specific identifier
   * (e.g. ``app:``).
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost(
    request: Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AuthorityResponse,
    Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/authorities/{authority_id}/confirm"),
        auth: noneAuth,
        pathParams: [{ name: "authority_id", value: request.authorityId, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: authorityConfirmRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError,
      },
      options,
    );
  }

  /**
   * Create Authority Endpoint
   *
   * @remarks
   * Create a Tier 2 standing authority for an existing subscription.
   *
   * Returns the server-recorded authority (status='pending') plus the chain-specific payload the
   * customer's wallet signs to land the on-chain authorisation. The AlgoVoi widget consumes the
   * payload; the customer signs the 6-action atomic group; AlgoVoi confirms the landing and a
   * separate POST /confirm transitions to 'active'.
   *
   * @returns Successful Response
   *
   * @throws {@link Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAuthorityEndpointV1RecurringAuthoritiesPost(
    request: Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostRequest,
    options?: RequestOptions,
  ): ApiPromise<AuthorityCreateResponse, Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/authorities"),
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
        body: { kind: "json", value: request.body, schema: authorityCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: authorityCreateResponseSchema },
        errorFactory: Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError,
      },
      options,
    );
  }

  /**
   * Get Authority Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet(
    request: Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<AuthorityResponse, Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/recurring/authorities/{authority_id}"),
        auth: noneAuth,
        pathParams: [{ name: "authority_id", value: request.authorityId, schema: s.string() }],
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
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError,
      },
      options,
    );
  }

  /**
   * List Authorities Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuthoritiesEndpointV1RecurringAuthoritiesGet(
    request: Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AuthorityResponse[], Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/recurring/authorities"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "subscription_id",
            value: request.subscriptionId,
            schema: s.optional(s.lazy(() => subscriptionIdSchema)),
          },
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
        success: { kind: "json", schema: s.array(s.lazy(() => authorityResponseSchema)) },
        errorFactory: Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError,
      },
      options,
    );
  }

  /**
   * Manual Pull Endpoint
   *
   * @remarks
   * Manually request a pull cycle. Returns the (unchanged) authority record.
   *
   * The actual chain-side pull submission is performed by the Sprint 1.5c cycle reaper (which this
   * endpoint signals via setting ``next_cycle_due_at = now``). For 1.5b this endpoint validates the
   * request shape and updates next_cycle_due_at; the reaper picks up on its next sweep.
   *
   * 202 Accepted — the pull will execute on the reaper's next tick, not synchronously.
   *
   * @returns Successful Response
   *
   * @throws {@link Recurring.ManualPullEndpointV1RecurringPullsPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  manualPullEndpointV1RecurringPullsPost(
    request: Recurring.ManualPullEndpointV1RecurringPullsPostRequest,
    options?: RequestOptions,
  ): ApiPromise<AuthorityResponse, Recurring.ManualPullEndpointV1RecurringPullsPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/pulls"),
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
        body: { kind: "json", value: request.body, schema: pullCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Recurring.ManualPullEndpointV1RecurringPullsPostError,
      },
      options,
    );
  }

  /**
   * Pause Authority Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost(
    request: Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AuthorityResponse,
    Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/authorities/{authority_id}/pause"),
        auth: noneAuth,
        pathParams: [{ name: "authority_id", value: request.authorityId, schema: s.string() }],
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
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError,
      },
      options,
    );
  }

  /**
   * Resume Authority Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost(
    request: Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AuthorityResponse,
    Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/authorities/{authority_id}/resume"),
        auth: noneAuth,
        pathParams: [{ name: "authority_id", value: request.authorityId, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: authorityResumeRequestSchema },
      },
      {
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError,
      },
      options,
    );
  }

  /**
   * Revoke Authority Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost(
    request: Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AuthorityResponse,
    Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurring/authorities/{authority_id}/revoke"),
        auth: noneAuth,
        pathParams: [{ name: "authority_id", value: request.authorityId, schema: s.string() }],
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
        success: { kind: "json", schema: authorityResponseSchema },
        errorFactory: Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError,
      },
      options,
    );
  }
}

export namespace Recurring {
  export type ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostRequest = {
    authorityId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: AuthorityConfirmRequest;
  };

  export class ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type CreateAuthorityEndpointV1RecurringAuthoritiesPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: AuthorityCreate;
  };

  export class CreateAuthorityEndpointV1RecurringAuthoritiesPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuthorityEndpointV1RecurringAuthoritiesPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetRequest = {
    authorityId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest = {
    subscriptionId?: SubscriptionId;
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

  export const listAuthoritiesEndpointV1RecurringAuthoritiesGetRequestSchema: Schema<ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest> =
    s.lazySchema(() =>
      s.object<ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest>({
        subscriptionId: s.optional(s.lazy(() => subscriptionIdSchema)),
        status: s.optional(s.lazy(() => statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        tenantId: s.optional(s.lazy(() => tenantIdSchema)),
        xTenantId: s.optional(s.lazy(() => xTenantIdSchema)),
        authorization: s.optional(s.lazy(() => authorizationSchema)),
      }),
    );

  export class ListAuthoritiesEndpointV1RecurringAuthoritiesGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListAuthoritiesEndpointV1RecurringAuthoritiesGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ManualPullEndpointV1RecurringPullsPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: PullCreate;
  };

  export class ManualPullEndpointV1RecurringPullsPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ManualPullEndpointV1RecurringPullsPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostRequest = {
    authorityId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostRequest = {
    authorityId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: AuthorityResumeRequest;
  };

  export class ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostRequest = {
    authorityId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }
}
