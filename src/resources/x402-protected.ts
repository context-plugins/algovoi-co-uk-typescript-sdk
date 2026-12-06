import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { paymentSignatureSchema, type PaymentSignature } from "../models/unions/payment-signature.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xAtbCredentialSchema, type XAtbCredential } from "../models/unions/xatb-credential.js";
import { xAtbZkCredentialSchema, type XAtbZkCredential } from "../models/unions/xatb-zk-credential.js";
import { xPaymentModelSchema, type XPaymentModel } from "../models/unions/xpayment-model.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class X402Protected {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get Protected Resource
   *
   * @remarks
   * x402-compliant protected resource endpoint.
   *
   * Accepts payment proof via either header (compatible with both specs):
   * - X-PAYMENT (gateway spec)
   * - PAYMENT-SIGNATURE (coinbase/x402 spec, used by AlgoVoi extension)
   *
   * - No payment header → HTTP 402 + PAYMENT-REQUIRED header
   * - Payment header → verify on-chain → HTTP 200 + body
   *
   * @returns Successful Response
   *
   * @throws {@link X402Protected.GetProtectedResourceProtectedResourceIdGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProtectedResourceProtectedResourceIdGet(
    request: X402Protected.GetProtectedResourceProtectedResourceIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, X402Protected.GetProtectedResourceProtectedResourceIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/protected/{resource_id}"),
        auth: noneAuth,
        pathParams: [{ name: "resource_id", value: request.resourceId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-payment",
            value: request.xPayment,
            schema: s.optional(s.lazy(() => xPaymentModelSchema)),
          },
          {
            name: "PAYMENT-SIGNATURE",
            value: request.paymentSignature,
            schema: s.optional(s.lazy(() => paymentSignatureSchema)),
          },
          {
            name: "X-ATB-Credential",
            value: request.xAtbCredential,
            schema: s.optional(s.lazy(() => xAtbCredentialSchema)),
          },
          {
            name: "X-ATB-ZK-Credential",
            value: request.xAtbZkCredential,
            schema: s.optional(s.lazy(() => xAtbZkCredentialSchema)),
          },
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
        success: { kind: "json", schema: s.unknown() },
        errorFactory: X402Protected.GetProtectedResourceProtectedResourceIdGetError,
      },
      options,
    );
  }
}

export namespace X402Protected {
  export type GetProtectedResourceProtectedResourceIdGetRequest = {
    resourceId: string;
    tenantId?: TenantId;
    xPayment?: XPaymentModel;
    paymentSignature?: PaymentSignature;
    xAtbCredential?: XAtbCredential;
    xAtbZkCredential?: XAtbZkCredential;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetProtectedResourceProtectedResourceIdGetError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProtectedResourceProtectedResourceIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }
}
