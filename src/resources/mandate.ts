import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { mandatePayRequestInternalSchema, type MandatePayRequest } from "../models/mandate-pay-request.js";
import { mandatePayResponseSchema, type MandatePayResponse } from "../models/mandate-pay-response.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import type { Servers } from "../servers.js";

export class Mandate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Mandate Pay
   *
   * @remarks
   * Pay for a resource using a mandate JWT.
   *
   * The mandate JWT is passed as a standard HTTP Bearer token. No X-Tenant-Id header is required —
   * mandate tokens are cross-tenant.
   *
   * On success, the mandate's balance_minor is debited and an on-chain transfer from AlgoVoi's hot
   * wallet to the merchant is executed. The response contains a signed access_token granting access
   * to the resource.
   *
   * @returns Successful Response
   *
   * @throws {@link Mandate.MandatePayMandatePayPostError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mandatePayMandatePayPost(
    request: Mandate.MandatePayMandatePayPostRequest,
    options?: RequestOptions,
  ): ApiPromise<MandatePayResponse, Mandate.MandatePayMandatePayPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mandate/pay"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: mandatePayRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: mandatePayResponseSchema },
        errorFactory: Mandate.MandatePayMandatePayPostError,
      },
      options,
    );
  }
}

export namespace Mandate {
  export type MandatePayMandatePayPostRequest = {
    tenantId?: TenantId;
    body: MandatePayRequest;
  };

  export class MandatePayMandatePayPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MandatePayMandatePayPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
