import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { mppChallengeRequestSchema, type MppChallengeRequest } from "../models/mpp-challenge-request.js";
import { mppChallengeResponseSchema, type MppChallengeResponse } from "../models/mpp-challenge-response.js";
import {
  payableReceiptVerifyRequestSchema,
  type PayableReceiptVerifyRequest,
} from "../models/payable-receipt-verify-request.js";
import {
  payableRfc9421VerifyRequestSchema,
  type PayableRfc9421VerifyRequest,
} from "../models/payable-rfc9421-verify-request.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { idempotencyKeySchema, type IdempotencyKey } from "../models/unions/idempotency-key.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Mpp {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.DeleteMppProbeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMppProbe(
    request: Mpp.DeleteMppProbeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.DeleteMppProbeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.record(s.string(), s.unknown())) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.DeleteMppProbeError,
      },
      options,
    );
  }

  /**
   * Mpp Subscription Resource
   *
   * @remarks
   * MPP subscription gate (API key auth).
   *
   * No proof → 402 + intent="subscription" challenge with periodCount/periodUnit. Credential
   * present → verify authority tx → create MppSubscription → return subscriptionId.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.GetMppSubByResourceIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMppSubByResourceId(
    request: Mpp.GetMppSubByResourceIdRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.GetMppSubByResourceIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mpp/sub/{resource_id}"),
        auth: noneAuth,
        pathParams: [{ name: "resource_id", value: request.resourceId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          {
            name: "Idempotency-Key",
            value: request.idempotencyKey,
            schema: s.optional(s.lazy(() => idempotencyKeySchema)),
          },
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.GetMppSubByResourceIdError,
      },
      options,
    );
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.HeadMppProbeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  headMppProbe(options?: RequestOptions): ApiPromise<undefined, Mpp.HeadMppProbeError> {
    return this.#rawClient.execute(
      {
        method: "HEAD",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Mpp.HeadMppProbeError,
      },
      options,
    );
  }

  /**
   * Mpp Challenge
   *
   * @remarks
   * Explicit challenge pre-fetch for MPP agents that want to obtain a challenge token before
   * building their payment transaction.
   *
   * Returns the same challenge object that GET /mpp/{resource_id} returns in its 401 body, allowing
   * agents to pipeline challenge fetch → pay → proof submission without the round-trip to the
   * resource endpoint.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.MppChallengeMppChallengePostError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppChallengeMppChallengePost(
    request: Mpp.MppChallengeMppChallengePostRequest,
    options?: RequestOptions,
  ): ApiPromise<MppChallengeResponse, Mpp.MppChallengeMppChallengePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mpp/challenge"),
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
        body: { kind: "json", value: request.body, schema: mppChallengeRequestSchema },
      },
      {
        success: { kind: "json", schema: mppChallengeResponseSchema },
        errorFactory: Mpp.MppChallengeMppChallengePostError,
      },
      options,
    );
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.MppProbeMppProbeDeleteError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppProbeMppProbeDelete(options?: RequestOptions): ApiPromise<unknown, Mpp.MppProbeMppProbeDeleteError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.MppProbeMppProbeDeleteError,
      },
      options,
    );
  }

  /**
   * Mpp Resource
   *
   * @remarks
   * IETF draft-httpauth-payment resource gate.
   *
   * No Authorization header → HTTP 401 + WWW-Authenticate: Payment challenge. Authorization:
   * Payment → validate challenge echo → verify on-chain → HTTP 200.
   *
   * The x402 /protected/{resource_id} endpoint is completely unchanged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.MppResourceMppResourceIdGetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppResourceMppResourceIdGet(
    request: Mpp.MppResourceMppResourceIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.MppResourceMppResourceIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mpp/{resource_id}"),
        auth: noneAuth,
        pathParams: [{ name: "resource_id", value: request.resourceId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.MppResourceMppResourceIdGetError,
      },
      options,
    );
  }

  /**
   * Mpp Subscription Resource
   *
   * @remarks
   * MPP subscription gate (API key auth).
   *
   * No proof → 402 + intent="subscription" challenge with periodCount/periodUnit. Credential
   * present → verify authority tx → create MppSubscription → return subscriptionId.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.MppSubscriptionResourceMppSubResourceIdPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppSubscriptionResourceMppSubResourceIdPost(
    request: Mpp.MppSubscriptionResourceMppSubResourceIdPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.MppSubscriptionResourceMppSubResourceIdPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mpp/sub/{resource_id}"),
        auth: noneAuth,
        pathParams: [{ name: "resource_id", value: request.resourceId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          {
            name: "Idempotency-Key",
            value: request.idempotencyKey,
            schema: s.optional(s.lazy(() => idempotencyKeySchema)),
          },
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.MppSubscriptionResourceMppSubResourceIdPostError,
      },
      options,
    );
  }

  /**
   * Mpp Verify Receipt
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.MppVerifyReceiptMppVerifyReceiptPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppVerifyReceiptMppVerifyReceiptPost(
    request: Mpp.MppVerifyReceiptMppVerifyReceiptPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.MppVerifyReceiptMppVerifyReceiptPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mpp/verify/receipt"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: payableReceiptVerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.MppVerifyReceiptMppVerifyReceiptPostError,
      },
      options,
    );
  }

  /**
   * Mpp Verify Rfc9421
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppVerifyRfc9421MppVerifyRfc9421Post(
    request: Mpp.MppVerifyRfc9421MppVerifyRfc9421PostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mpp/verify/rfc9421"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: payableRfc9421VerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError,
      },
      options,
    );
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.OptionsMppProbeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  optionsMppProbe(
    request: Mpp.OptionsMppProbeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.OptionsMppProbeError> {
    return this.#rawClient.execute(
      {
        method: "OPTIONS",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.record(s.string(), s.unknown())) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.OptionsMppProbeError,
      },
      options,
    );
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.PatchMppProbeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchMppProbe(
    request: Mpp.PatchMppProbeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.PatchMppProbeError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.record(s.string(), s.unknown())) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.PatchMppProbeError,
      },
      options,
    );
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.PostMppProbeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postMppProbe(
    request: Mpp.PostMppProbeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.PostMppProbeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.record(s.string(), s.unknown())) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.PostMppProbeError,
      },
      options,
    );
  }

  /**
   * Mpp Probe
   *
   * @remarks
   * Discovery probe + operator-level paid resource.
   *
   * No Authorization header → 402 + WWW-Authenticate: Payment challenge. Authorization: Payment →
   * verify on-chain → 200 receipt.
   *
   * Payment goes to the AlgoVoi operator address (not a tenant). No DB session needed — facilitator
   * verifies on-chain; receipt is logged.
   *
   * @returns Successful Response
   *
   * @throws {@link Mpp.PutMppProbeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putMppProbe(
    request: Mpp.PutMppProbeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Mpp.PutMppProbeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/mpp/probe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.record(s.string(), s.unknown())) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Mpp.PutMppProbeError,
      },
      options,
    );
  }
}

export namespace Mpp {
  export type DeleteMppProbeRequest = {
    body?: Record<string, unknown>;
  };

  export class DeleteMppProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMppProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type GetMppSubByResourceIdRequest = {
    resourceId: string;
    tenantId?: TenantId;
    authorization?: Authorization;
    idempotencyKey?: IdempotencyKey;
    xTenantId?: XTenantId;
  };

  export class GetMppSubByResourceIdError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMppSubByResourceIdError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export class HeadMppProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<HeadMppProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type MppChallengeMppChallengePostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: MppChallengeRequest;
  };

  export class MppChallengeMppChallengePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MppChallengeMppChallengePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export class MppProbeMppProbeDeleteError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MppProbeMppProbeDeleteError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type MppResourceMppResourceIdGetRequest = {
    resourceId: string;
    tenantId?: TenantId;
    authorization?: Authorization;
    xTenantId?: XTenantId;
  };

  export class MppResourceMppResourceIdGetError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MppResourceMppResourceIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type MppSubscriptionResourceMppSubResourceIdPostRequest = {
    resourceId: string;
    tenantId?: TenantId;
    authorization?: Authorization;
    idempotencyKey?: IdempotencyKey;
    xTenantId?: XTenantId;
  };

  export class MppSubscriptionResourceMppSubResourceIdPostError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MppSubscriptionResourceMppSubResourceIdPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type MppVerifyReceiptMppVerifyReceiptPostRequest = {
    authorization?: Authorization;
    body: PayableReceiptVerifyRequest;
  };

  export class MppVerifyReceiptMppVerifyReceiptPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MppVerifyReceiptMppVerifyReceiptPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type MppVerifyRfc9421MppVerifyRfc9421PostRequest = {
    authorization?: Authorization;
    body: PayableRfc9421VerifyRequest;
  };

  export class MppVerifyRfc9421MppVerifyRfc9421PostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MppVerifyRfc9421MppVerifyRfc9421PostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type OptionsMppProbeRequest = {
    body?: Record<string, unknown>;
  };

  export class OptionsMppProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OptionsMppProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type PatchMppProbeRequest = {
    body?: Record<string, unknown>;
  };

  export class PatchMppProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PatchMppProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type PostMppProbeRequest = {
    body?: Record<string, unknown>;
  };

  export class PostMppProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PostMppProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type PutMppProbeRequest = {
    body?: Record<string, unknown>;
  };

  export class PutMppProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutMppProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }
}
