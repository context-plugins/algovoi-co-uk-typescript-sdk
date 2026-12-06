import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { customerCreateInternalSchema, type CustomerCreate } from "../models/customer-create.js";
import { customerResponseInternalSchema, type CustomerResponse } from "../models/customer-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Customers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create Customer Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Customers.CreateCustomerEndpointV1CustomersPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomerEndpointV1CustomersPost(
    request: Customers.CreateCustomerEndpointV1CustomersPostRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomerResponse, Customers.CreateCustomerEndpointV1CustomersPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/customers"),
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
        body: { kind: "json", value: request.body, schema: customerCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: customerResponseInternalSchema },
        errorFactory: Customers.CreateCustomerEndpointV1CustomersPostError,
      },
      options,
    );
  }

  /**
   * List Customers Endpoint
   *
   * @returns Successful Response
   *
   * @throws {@link Customers.ListCustomersEndpointV1CustomersGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomersEndpointV1CustomersGet(
    request: Customers.ListCustomersEndpointV1CustomersGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CustomerResponse[], Customers.ListCustomersEndpointV1CustomersGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/customers"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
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
        success: { kind: "json", schema: s.array(s.lazy(() => customerResponseInternalSchema)) },
        errorFactory: Customers.ListCustomersEndpointV1CustomersGetError,
      },
      options,
    );
  }
}

export namespace Customers {
  export type CreateCustomerEndpointV1CustomersPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: CustomerCreate;
  };

  export class CreateCustomerEndpointV1CustomersPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomerEndpointV1CustomersPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ListCustomersEndpointV1CustomersGetRequest = {
    /** @default 50 */
    limit?: number;
    /** @default 0 */
    offset?: number;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export const listCustomersEndpointV1CustomersGetRequestSchema: Schema<ListCustomersEndpointV1CustomersGetRequest> =
    s.lazySchema(() =>
      s.object<ListCustomersEndpointV1CustomersGetRequest>({
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        tenantId: s.optional(s.lazy(() => tenantIdSchema)),
        xTenantId: s.optional(s.lazy(() => xTenantIdSchema)),
        authorization: s.optional(s.lazy(() => authorizationSchema)),
      }),
    );

  export class ListCustomersEndpointV1CustomersGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomersEndpointV1CustomersGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
