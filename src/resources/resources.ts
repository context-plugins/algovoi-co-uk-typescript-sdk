import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { resourceResponseSchema, type ResourceResponse } from "../models/resource-response.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class Resources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get Resource
   *
   * @returns Successful Response
   *
   * @throws {@link Resources.GetResourceResourcesResourceIdGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceResourcesResourceIdGet(
    request: Resources.GetResourceResourcesResourceIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<ResourceResponse, Resources.GetResourceResourcesResourceIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/resources/{resource_id}"),
        auth: noneAuth,
        pathParams: [{ name: "resource_id", value: request.resourceId, schema: s.string() }],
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
        success: { kind: "json", schema: resourceResponseSchema },
        errorFactory: Resources.GetResourceResourcesResourceIdGetError,
      },
      options,
    );
  }
}

export namespace Resources {
  export type GetResourceResourcesResourceIdGetRequest = {
    resourceId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetResourceResourcesResourceIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceResourcesResourceIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
