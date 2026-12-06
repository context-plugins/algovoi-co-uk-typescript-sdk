import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  dynamicPaymentLinkCreateInternalSchema,
  type DynamicPaymentLinkCreate,
} from "../models/dynamic-payment-link-create.js";
import {
  dynamicPaymentLinkResponseSchema,
  type DynamicPaymentLinkResponse,
} from "../models/dynamic-payment-link-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class PaymentLinks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create a dynamic payment link
   *
   * @remarks
   * Create a hosted checkout link for a specific fiat amount. The amount is converted to stablecoin
   * (USDC / aUSDC) or native crypto using the tenant's configured network and the live FX rate. The
   * returned `checkout_url` can be sent directly to the buyer.
   *
   * @returns Successful Response
   *
   * @throws {@link PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDynamicPaymentLinkV1PaymentLinksPost(
    request: PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostRequest,
    options?: RequestOptions,
  ): ApiPromise<DynamicPaymentLinkResponse, PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/payment-links"),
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
        body: { kind: "json", value: request.body, schema: dynamicPaymentLinkCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: dynamicPaymentLinkResponseSchema },
        errorFactory: PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError,
      },
      options,
    );
  }
}

export namespace PaymentLinks {
  export type CreateDynamicPaymentLinkV1PaymentLinksPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: DynamicPaymentLinkCreate;
  };

  export class CreateDynamicPaymentLinkV1PaymentLinksPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDynamicPaymentLinkV1PaymentLinksPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
