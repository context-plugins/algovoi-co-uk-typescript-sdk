import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { actionRefRequestSchema, type ActionRefRequest } from "../models/action-ref-request.js";
import { actionRefResponseSchema, type ActionRefResponse } from "../models/action-ref-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { mppVerifyRequestSchema, type MppVerifyRequest } from "../models/mpp-verify-request.js";
import { mppVerifyResponseSchema, type MppVerifyResponse } from "../models/mpp-verify-response.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import {
  tenantIdMppVerifyV1VerifyPostSchema,
  type TenantIdMppVerifyV1VerifyPost,
} from "../models/unions/tenant-id-mpp-verify-v1-verify-post.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Verify {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * action_ref verifier — schema and spec reference
   *
   * @remarks
   * Return the input schema and spec reference for the action_ref verifier.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  actionRefInfoVerifyActionRefGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/verify/action-ref"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Explain
   *
   * @remarks
   * Debug a signed message: pass/fail PLUS why -- the exact canonical signing base, covered
   * components, params, a Content-Digest recomputation, and human 'how to fix' notes. Free. This is
   * the #1 thing agent builders asked us to ship. public_key_hex/did_key is optional; without it
   * you still get the signing base.
   *
   * @returns Successful Response
   *
   * @throws {@link Verify.ExplainVerifyRfc9421ExplainPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  explainVerifyRfc9421ExplainPost(
    request: Verify.ExplainVerifyRfc9421ExplainPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Verify.ExplainVerifyRfc9421ExplainPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/verify/rfc9421/explain"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Verify.ExplainVerifyRfc9421ExplainPostError,
      },
      options,
    );
  }

  /**
   * MPP payment verification
   *
   * @remarks
   * Verify an on-chain payment transaction for the MPP adapter.
   *
   * The adapter submits the tx_id and network from the payer's credential; the gateway looks up the
   * resource definition to get the expected amount and receiver, then delegates to the facilitator
   * for on-chain confirmation.
   *
   * Returns a receipt JWT on success.
   *
   * @returns Successful Response
   *
   * @throws {@link Verify.MppVerifyV1VerifyPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mppVerifyV1VerifyPost(
    request: Verify.MppVerifyV1VerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<MppVerifyResponse, Verify.MppVerifyV1VerifyPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/verify"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "tenant_id",
            value: request.tenantId,
            schema: s.optional(s.lazy(() => tenantIdMppVerifyV1VerifyPostSchema)),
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
        body: { kind: "json", value: request.body, schema: mppVerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: mppVerifyResponseSchema },
        errorFactory: Verify.MppVerifyV1VerifyPostError,
      },
      options,
    );
  }

  /**
   * RFC 9421 verifier — schema and spec reference
   *
   * @remarks
   * Return the input schema and spec reference for the RFC 9421 verifier.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rfc9421InfoVerifyRfc9421Get(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/verify/rfc9421"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Sign Demo
   *
   * @remarks
   * Known-good signer/playground: give raw request inputs, get a correctly-signed request + the
   * signing base + an EPHEMERAL demo key to verify it with. NEVER send a private key — it signs
   * with a fresh throwaway key so you can diff your own signer against a reference. Free.
   *
   * @returns Successful Response
   *
   * @throws {@link Verify.SignDemoVerifyRfc9421SignPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  signDemoVerifyRfc9421SignPost(
    request: Verify.SignDemoVerifyRfc9421SignPostRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Verify.SignDemoVerifyRfc9421SignPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/verify/rfc9421/sign"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Verify.SignDemoVerifyRfc9421SignPostError,
      },
      options,
    );
  }

  /**
   * Compute and verify an action_ref canonical hash
   *
   * @remarks
   * Compute the canonical action_ref for the supplied payload.
   *
   * The canonical form is RFC 8785 JCS (keys sorted, no whitespace). The action_ref is
   * SHA-256(canonical_bytes), lowercase hex.
   *
   * This is the same computation the AlgoVoi production stack applies before issuing a compliance
   * receipt — any implementation that produces a different hash for the same input is
   * non-conformant.
   *
   * @returns Successful Response
   *
   * @throws {@link Verify.VerifyActionRefVerifyActionRefPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyActionRefVerifyActionRefPost(
    request: Verify.VerifyActionRefVerifyActionRefPostRequest,
    options?: RequestOptions,
  ): ApiPromise<ActionRefResponse, Verify.VerifyActionRefVerifyActionRefPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/verify/action-ref"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: actionRefRequestSchema },
      },
      {
        success: { kind: "json", schema: actionRefResponseSchema },
        errorFactory: Verify.VerifyActionRefVerifyActionRefPostError,
      },
      options,
    );
  }

  /**
   * Verify
   *
   * @remarks
   * Verify an audit bundle.
   *
   * The request body MUST be JSON. The bundle is verified in-memory and the result is returned;
   * nothing is persisted. If the bundle is signed and you want bundle_signature verified, pass the
   * signing key in the `X-Audit-Bundle-Key` header; otherwise the signature step is skipped (the
   * structural checks 1 and 2 still run).
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyVerifyPost(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/verify"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Verify
   *
   * @remarks
   * Verify a signed message offline. Caller supplies the envelope + the key they EXPECT the signer
   * to hold (anchoring). Returns valid/errors -- never throws on a verification failure, only on a
   * malformed request.
   *
   * @returns Successful Response
   *
   * @throws {@link Verify.VerifyVerifyRfc9421PostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyVerifyRfc9421Post(
    request: Verify.VerifyVerifyRfc9421PostRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Verify.VerifyVerifyRfc9421PostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/verify/rfc9421"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Verify.VerifyVerifyRfc9421PostError,
      },
      options,
    );
  }
}

export namespace Verify {
  export type ExplainVerifyRfc9421ExplainPostRequest = {
    body: Record<string, unknown>;
  };

  export class ExplainVerifyRfc9421ExplainPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ExplainVerifyRfc9421ExplainPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type MppVerifyV1VerifyPostRequest = {
    tenantId?: TenantIdMppVerifyV1VerifyPost;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: MppVerifyRequest;
  };

  export class MppVerifyV1VerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MppVerifyV1VerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SignDemoVerifyRfc9421SignPostRequest = {
    body: Record<string, unknown>;
  };

  export class SignDemoVerifyRfc9421SignPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SignDemoVerifyRfc9421SignPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type VerifyActionRefVerifyActionRefPostRequest = {
    body: ActionRefRequest;
  };

  export class VerifyActionRefVerifyActionRefPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyActionRefVerifyActionRefPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type VerifyVerifyRfc9421PostRequest = {
    body: Record<string, unknown>;
  };

  export class VerifyVerifyRfc9421PostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyVerifyRfc9421PostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
