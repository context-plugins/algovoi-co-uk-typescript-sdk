import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { challengeRequestInternalSchema, type ChallengeRequest } from "../models/challenge-request.js";
import { challengeResponseSchema, type ChallengeResponse } from "../models/challenge-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import {
  subscriptionInvoiceResponseInternalSchema,
  type SubscriptionInvoiceResponse,
} from "../models/subscription-invoice-response.js";
import { subscriptionResponseSchema, type SubscriptionResponse } from "../models/subscription-response.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import {
  statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema,
  type StatusMySubscriptionsV1RecurrMeSubscriptionsGet,
} from "../models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.js";
import { subscriptionIdSchema, type SubscriptionId } from "../models/unions/subscription-id.js";
import { verifyRequestInternalSchema, type VerifyRequest } from "../models/verify-request.js";
import { verifyResponseSchema, type VerifyResponse } from "../models/verify-response.js";
import type { Servers } from "../servers.js";

export class Recurr {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Challenge Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Recurr.ChallengeEndpointV1RecurrAuthChallengePostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  challengeEndpointV1RecurrAuthChallengePost(
    request: Recurr.ChallengeEndpointV1RecurrAuthChallengePostRequest,
    options?: RequestOptions,
  ): ApiPromise<ChallengeResponse, Recurr.ChallengeEndpointV1RecurrAuthChallengePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurr/auth/challenge"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: challengeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: challengeResponseSchema },
        errorFactory: Recurr.ChallengeEndpointV1RecurrAuthChallengePostError,
      },
      options,
    );
  }

  /**
   * My Invoices
   *
   * @returns Successful Response
   *
   * @throws {@link Recurr.MyInvoicesV1RecurrMeInvoicesGetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  myInvoicesV1RecurrMeInvoicesGet(
    request: Recurr.MyInvoicesV1RecurrMeInvoicesGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SubscriptionInvoiceResponse[], Recurr.MyInvoicesV1RecurrMeInvoicesGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/recurr/me/invoices"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "subscription_id",
            value: request.subscriptionId,
            schema: s.optional(s.lazy(() => subscriptionIdSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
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
        success: { kind: "json", schema: s.array(s.lazy(() => subscriptionInvoiceResponseInternalSchema)) },
        errorFactory: Recurr.MyInvoicesV1RecurrMeInvoicesGetError,
      },
      options,
    );
  }

  /**
   * My Subscription Cancel
   *
   * @returns Successful Response
   *
   * @throws {@link Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost(
    request: Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurr/me/subscriptions/{subscription_id}/cancel"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
        query: [],
        headers: [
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
        errorFactory: Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError,
      },
      options,
    );
  }

  /**
   * My Subscription Detail
   *
   * @returns Successful Response
   *
   * @throws {@link Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet(
    request: Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SubscriptionResponse,
    Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/recurr/me/subscriptions/{subscription_id}"),
        auth: noneAuth,
        pathParams: [{ name: "subscription_id", value: request.subscriptionId, schema: s.string() }],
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
        success: { kind: "json", schema: subscriptionResponseSchema },
        errorFactory: Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError,
      },
      options,
    );
  }

  /**
   * My Subscriptions
   *
   * @remarks
   * Cross-tenant. Returns every subscription where the wallet matches a customer row, regardless of
   * which tenant owns that subscription.
   *
   * @returns Successful Response
   *
   * @throws {@link Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mySubscriptionsV1RecurrMeSubscriptionsGet(
    request: Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SubscriptionResponse[], Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/recurr/me/subscriptions"),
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
        ],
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
        success: { kind: "json", schema: s.array(s.lazy(() => subscriptionResponseSchema)) },
        errorFactory: Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError,
      },
      options,
    );
  }

  /**
   * Verify Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Recurr.VerifyEndpointV1RecurrAuthVerifyPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyEndpointV1RecurrAuthVerifyPost(
    request: Recurr.VerifyEndpointV1RecurrAuthVerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<VerifyResponse, Recurr.VerifyEndpointV1RecurrAuthVerifyPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/recurr/auth/verify"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: verifyRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: verifyResponseSchema },
        errorFactory: Recurr.VerifyEndpointV1RecurrAuthVerifyPostError,
      },
      options,
    );
  }
}

export namespace Recurr {
  export type ChallengeEndpointV1RecurrAuthChallengePostRequest = {
    body: ChallengeRequest;
  };

  export class ChallengeEndpointV1RecurrAuthChallengePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ChallengeEndpointV1RecurrAuthChallengePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type MyInvoicesV1RecurrMeInvoicesGetRequest = {
    subscriptionId?: SubscriptionId;
    /** @default 50 */
    limit?: number;
    /** @default 0 */
    offset?: number;
    authorization?: Authorization;
  };

  export const myInvoicesV1RecurrMeInvoicesGetRequestSchema: Schema<MyInvoicesV1RecurrMeInvoicesGetRequest> =
    s.lazySchema(() =>
      s.object<MyInvoicesV1RecurrMeInvoicesGetRequest>({
        subscriptionId: s.optional(s.lazy(() => subscriptionIdSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        authorization: s.optional(s.lazy(() => authorizationSchema)),
      }),
    );

  export class MyInvoicesV1RecurrMeInvoicesGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MyInvoicesV1RecurrMeInvoicesGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostRequest = {
    subscriptionId: string;
    authorization?: Authorization;
  };

  export class MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetRequest = {
    subscriptionId: string;
    authorization?: Authorization;
  };

  export class MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type MySubscriptionsV1RecurrMeSubscriptionsGetRequest = {
    status?: StatusMySubscriptionsV1RecurrMeSubscriptionsGet;
    /** @default 50 */
    limit?: number;
    /** @default 0 */
    offset?: number;
    authorization?: Authorization;
  };

  export const mySubscriptionsV1RecurrMeSubscriptionsGetRequestSchema: Schema<MySubscriptionsV1RecurrMeSubscriptionsGetRequest> =
    s.lazySchema(() =>
      s.object<MySubscriptionsV1RecurrMeSubscriptionsGetRequest>({
        status: s.optional(s.lazy(() => statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        authorization: s.optional(s.lazy(() => authorizationSchema)),
      }),
    );

  export class MySubscriptionsV1RecurrMeSubscriptionsGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MySubscriptionsV1RecurrMeSubscriptionsGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type VerifyEndpointV1RecurrAuthVerifyPostRequest = {
    body: VerifyRequest;
  };

  export class VerifyEndpointV1RecurrAuthVerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyEndpointV1RecurrAuthVerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
