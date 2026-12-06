import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { paymentSignatureSchema, type PaymentSignature } from "../models/unions/payment-signature.js";
import { xAtbCredentialSchema, type XAtbCredential } from "../models/unions/xatb-credential.js";
import { xAtbZkCredentialSchema, type XAtbZkCredential } from "../models/unions/xatb-zk-credential.js";
import { xPaymentModelSchema, type XPaymentModel } from "../models/unions/xpayment-model.js";
import type { Servers } from "../servers.js";

export class PublicResource {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Public Resource
   *
   * @remarks
   * Public, tenant-scoped x402 resource endpoint. See module docstring.
   *
   * @returns Successful Response
   *
   * @throws {@link PublicResource.PublicResourceRTenantShortIdResourceIdGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publicResourceRTenantShortIdResourceIdGet(
    request: PublicResource.PublicResourceRTenantShortIdResourceIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, PublicResource.PublicResourceRTenantShortIdResourceIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/r/{tenant_short_id}/{resource_id}"),
        auth: noneAuth,
        pathParams: [
          { name: "tenant_short_id", value: request.tenantShortId, schema: s.string() },
          { name: "resource_id", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [
          {
            name: "X-PAYMENT",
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: PublicResource.PublicResourceRTenantShortIdResourceIdGetError,
      },
      options,
    );
  }
}

export namespace PublicResource {
  export type PublicResourceRTenantShortIdResourceIdGetRequest = {
    tenantShortId: string;
    resourceId: string;
    xPayment?: XPaymentModel;
    paymentSignature?: PaymentSignature;
    xAtbCredential?: XAtbCredential;
    xAtbZkCredential?: XAtbZkCredential;
  };

  export class PublicResourceRTenantShortIdResourceIdGetError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PublicResourceRTenantShortIdResourceIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
