import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { payoutCreateResponseSchema, type PayoutCreateResponse } from "../models/payout-create-response.js";
import { payoutCreateInternalSchema, type PayoutCreate } from "../models/payout-create.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Payouts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Initiate on-chain payout
   *
   * @remarks
   * Initiate an on-chain transfer from the tenant's custodial balance.
   *
   * Idempotent on ``reference``: submitting the same reference twice returns the original payout_id
   * + tx_id without re-broadcasting to the chain.
   *
   * Supported networks (MVP): algorand_mainnet, voi_mainnet (USDC / aUSDC). currency must be USD
   * (USDC peg assumed 1:1).
   *
   * @returns Successful Response
   *
   * @throws {@link Payouts.CreatePayoutV1PayoutsPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPayoutV1PayoutsPost(
    request: Payouts.CreatePayoutV1PayoutsPostRequest,
    options?: RequestOptions,
  ): ApiPromise<PayoutCreateResponse, Payouts.CreatePayoutV1PayoutsPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/payouts"),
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
        body: { kind: "json", value: request.body, schema: payoutCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: payoutCreateResponseSchema },
        errorFactory: Payouts.CreatePayoutV1PayoutsPostError,
      },
      options,
    );
  }
}

export namespace Payouts {
  export type CreatePayoutV1PayoutsPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: PayoutCreate;
  };

  export class CreatePayoutV1PayoutsPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePayoutV1PayoutsPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
