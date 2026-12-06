import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { receiptVerifyRequestSchema, type ReceiptVerifyRequest } from "../models/receipt-verify-request.js";
import {
  receiptVerifyResponseSchema,
  type ReceiptVerifyResponse,
} from "../models/receipt-verify-response.js";
import { screenRequestInternalSchema, type ScreenRequest } from "../models/screen-request.js";
import { screenResponseSchema, type ScreenResponse } from "../models/screen-response.js";
import {
  settlementEvidenceResponseSchema,
  type SettlementEvidenceResponse,
} from "../models/settlement-evidence-response.js";
import { trustQueryRequestSchema, type TrustQueryRequest } from "../models/trust-query-request.js";
import { trustQueryResponseSchema, type TrustQueryResponse } from "../models/trust-query-response.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Compliance {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Attestation
   *
   * @remarks
   * Return the gateway's full compliance posture as a verifiable transparency surface. Free, no
   * rate limit (cached server-side).
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attestationComplianceAttestationGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/compliance/attestation"),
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
   * Fetch chain-evidence capture status (and bundle, when captured)
   *
   * @remarks
   * Returns the settlement-evidence capture status for one of the calling tenant's settled
   * payments, keyed on its content-addressed settled_payment_ref. When status is 'captured',
   * includes chain_binding = {scheme, bundle_sha256, bundle} — an offline-verifiable avm-proofpack
   * state-proof bundle. Only the owning tenant may fetch its evidence.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet(
    request: Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SettlementEvidenceResponse,
    Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/receipt/settlement-evidence/{settled_payment_ref}"),
        auth: noneAuth,
        pathParams: [{ name: "settled_payment_ref", value: request.settledPaymentRef, schema: s.string() }],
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
        success: { kind: "json", schema: settlementEvidenceResponseSchema },
        errorFactory: Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError,
      },
      options,
    );
  }

  /**
   * Screen
   *
   * @remarks
   * Pre-payment recipient screen. Returns a SAMLA-compliant verdict.
   *
   * @returns Successful Response
   *
   * @throws {@link Compliance.ScreenComplianceScreenPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  screenComplianceScreenPost(
    request: Compliance.ScreenComplianceScreenPostRequest,
    options?: RequestOptions,
  ): ApiPromise<ScreenResponse, Compliance.ScreenComplianceScreenPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/compliance/screen"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: screenRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: screenResponseSchema },
        errorFactory: Compliance.ScreenComplianceScreenPostError,
      },
      options,
    );
  }

  /**
   * Trust Query
   *
   * @remarks
   * Composite trust verdict over a chain of substrate receipts.
   *
   * Submit decoded compliance receipts, settlement attestations, refund receipts, and/or
   * cancellation receipts. Returns TRUSTED/PROVISIONAL/INSUFFICIENT_EVIDENCE/ UNTRUSTED plus a
   * content-addressed composite_hash and a signed CtqResponse.
   *
   * @returns Successful Response
   *
   * @throws {@link Compliance.TrustQueryComplianceTrustQueryPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  trustQueryComplianceTrustQueryPost(
    request: Compliance.TrustQueryComplianceTrustQueryPostRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustQueryResponse, Compliance.TrustQueryComplianceTrustQueryPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/compliance/trust-query"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: trustQueryRequestSchema },
      },
      {
        success: { kind: "json", schema: trustQueryResponseSchema },
        errorFactory: Compliance.TrustQueryComplianceTrustQueryPostError,
      },
      options,
    );
  }

  /**
   * Verify a JWS compliance receipt
   *
   * @remarks
   * Cryptographically verifies a compact JWS compliance receipt or settlement attestation. Checks
   * signature, algorithm whitelist, canon_version registry, JCS re-canonicalisation, required
   * fields, and optionally payment_hash binding.
   *
   * @returns Successful Response
   *
   * @throws {@link Compliance.VerifyReceiptV1ReceiptVerifyPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyReceiptV1ReceiptVerifyPost(
    request: Compliance.VerifyReceiptV1ReceiptVerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<ReceiptVerifyResponse, Compliance.VerifyReceiptV1ReceiptVerifyPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/receipt/verify"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: receiptVerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: receiptVerifyResponseSchema },
        errorFactory: Compliance.VerifyReceiptV1ReceiptVerifyPostError,
      },
      options,
    );
  }
}

export namespace Compliance {
  export type GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetRequest = {
    settledPaymentRef: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type ScreenComplianceScreenPostRequest = {
    body: ScreenRequest;
  };

  export class ScreenComplianceScreenPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ScreenComplianceScreenPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type TrustQueryComplianceTrustQueryPostRequest = {
    body: TrustQueryRequest;
  };

  export class TrustQueryComplianceTrustQueryPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<TrustQueryComplianceTrustQueryPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type VerifyReceiptV1ReceiptVerifyPostRequest = {
    body: ReceiptVerifyRequest;
  };

  export class VerifyReceiptV1ReceiptVerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyReceiptV1ReceiptVerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
