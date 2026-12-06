import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { activateBodySchema, type ActivateBody } from "../models/activate-body.js";
import { checkoutBodySchema, type CheckoutBody } from "../models/checkout-body.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import type { Servers } from "../servers.js";

export class SuiteStore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Suite Store Activate
   *
   * @remarks
   * Bind a paid Agent Mesh entitlement to its holder's agent DIDs and mint the licence.
   *
   * The mesh settles only for a PARTY to a transaction, so the licence must name its holder. We
   * cannot know that at checkout, hence this step.
   *
   * Binding is near-permanent by design. Same DIDs => idempotent (re-fetch your licence). Different
   * DIDs => a rebind, allowed only once every REBIND_COOLDOWN (see the constant): rare enough that
   * no one can rebind per-counterparty to run a rail, frequent enough to rescue a lost key. A
   * rebind re-mints the licence bound to the new DIDs under a fresh fulfilment ref and supersedes
   * the old one in our records. The old licence is offline-verifiable, so this cannot claw back a
   * *stolen* key already in another party's hands — it restores control after a genuine loss.
   *
   * The read-then-write runs under SELECT … FOR UPDATE. Without that row lock two concurrent
   * activations could both observe "not yet bound" and both mint, quietly defeating the whole
   * control (a TOCTOU race). The lock is load-bearing security, not an optimisation.
   *
   * @returns Successful Response
   *
   * @throws {@link SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suiteStoreActivateSuiteStoreOrderTokenActivatePost(
    request: SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/suite-store/order/{token}/activate"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: activateBodySchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError,
      },
      options,
    );
  }

  /**
   * Suite Store Checkout
   *
   * @remarks
   * Create a hosted-checkout payment link + a pending order keyed by the link token.
   *
   * @returns Successful Response
   *
   * @throws {@link SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suiteStoreCheckoutSuiteStoreCheckoutPost(
    request: SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/suite-store/checkout"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: checkoutBodySchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError,
      },
      options,
    );
  }

  /**
   * Suite Store Order Status
   *
   * @returns Successful Response
   *
   * @throws {@link SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet(
    request: SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/suite-store/order/{token}/status"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError,
      },
      options,
    );
  }

  /**
   * Suite Store Settled
   *
   * @remarks
   * Inbound settlement webhook. Verify HMAC → fulfil → cache + email. Idempotent.
   *
   * Returns 200 once fulfilled (or already fulfilled / not-a-suite-order); 5xx on fulfilment
   * failure so the outbound dispatcher redelivers with backoff.
   *
   * @returns Successful Response
   *
   * @throws {@link SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suiteStoreSettledSuiteStoreSettledPost(
    request: SuiteStore.SuiteStoreSettledSuiteStoreSettledPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/suite-store/settled"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "x-algovoi-signature", value: request.xAlgovoiSignature, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError,
      },
      options,
    );
  }
}

export namespace SuiteStore {
  export type SuiteStoreActivateSuiteStoreOrderTokenActivatePostRequest = {
    token: string;
    body: ActivateBody;
  };

  export class SuiteStoreActivateSuiteStoreOrderTokenActivatePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SuiteStoreActivateSuiteStoreOrderTokenActivatePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SuiteStoreCheckoutSuiteStoreCheckoutPostRequest = {
    body: CheckoutBody;
  };

  export class SuiteStoreCheckoutSuiteStoreCheckoutPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SuiteStoreCheckoutSuiteStoreCheckoutPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetRequest = {
    token: string;
  };

  export class SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SuiteStoreSettledSuiteStoreSettledPostRequest = {
    xAlgovoiSignature?: string;
  };

  export class SuiteStoreSettledSuiteStoreSettledPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SuiteStoreSettledSuiteStoreSettledPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
