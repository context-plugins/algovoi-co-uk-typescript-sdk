import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import {
  mandatePortalResponseSchema,
  type MandatePortalResponse,
} from "../models/mandate-portal-response.js";
import { topupCaptureResponseSchema, type TopupCaptureResponse } from "../models/topup-capture-response.js";
import {
  topupInitiateRequestInternalSchema,
  type TopupInitiateRequest,
} from "../models/topup-initiate-request.js";
import {
  topupInitiateResponseSchema,
  type TopupInitiateResponse,
} from "../models/topup-initiate-response.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import type { Servers } from "../servers.js";

export class MandatePortal {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get Mandate Portal
   *
   * @remarks
   * Load public portal view for a mandate.
   *
   * Returns balance, status, JWT token (if active), and last 10 charges. The mandate_id is the
   * user's credential — treat it like an account number.
   *
   * @returns Successful Response
   *
   * @throws {@link MandatePortal.GetMandatePortalMandatePortalMandateIdGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMandatePortalMandatePortalMandateIdGet(
    request: MandatePortal.GetMandatePortalMandatePortalMandateIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<MandatePortalResponse, MandatePortal.GetMandatePortalMandatePortalMandateIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mandate/portal/{mandate_id}"),
        auth: noneAuth,
        pathParams: [{ name: "mandate_id", value: request.mandateId, schema: s.string() }],
        query: [
          { name: "include_token", value: request.includeToken, schema: s.defaulted(s.boolean(), true) },
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: mandatePortalResponseSchema },
        errorFactory: MandatePortal.GetMandatePortalMandatePortalMandateIdGetError,
      },
      options,
    );
  }

  /**
   * Portal Topup Capture
   *
   * @remarks
   * Capture a PayPal payment after buyer approval.
   *
   * Idempotent — safe to call again if the first attempt timed out.
   *
   * @returns Successful Response
   *
   * @throws {@link MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  portalTopupCaptureMandatePortalMandateIdTopupCapturePost(
    request: MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    TopupCaptureResponse,
    MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mandate/portal/{mandate_id}/topup/capture"),
        auth: noneAuth,
        pathParams: [{ name: "mandate_id", value: request.mandateId, schema: s.string() }],
        query: [
          { name: "token", value: request.token, schema: s.string() },
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: topupCaptureResponseSchema },
        errorFactory: MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError,
      },
      options,
    );
  }

  /**
   * Portal Topup Initiate
   *
   * @remarks
   * Initiate a PayPal top-up for a mandate.
   *
   * Returns an approval_url — redirect the user's browser there. After approval, PayPal redirects
   * to return_url with ?token=. Then call POST /topup/capture with that token.
   *
   * @returns Successful Response
   *
   * @throws {@link MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  portalTopupInitiateMandatePortalMandateIdTopupInitiatePost(
    request: MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    TopupInitiateResponse,
    MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mandate/portal/{mandate_id}/topup/initiate"),
        auth: noneAuth,
        pathParams: [{ name: "mandate_id", value: request.mandateId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: topupInitiateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: topupInitiateResponseSchema },
        errorFactory: MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError,
      },
      options,
    );
  }
}

export namespace MandatePortal {
  export type GetMandatePortalMandatePortalMandateIdGetRequest = {
    mandateId: string;
    /** Include JWT token in response @default true */
    includeToken?: boolean;
    tenantId?: TenantId;
  };

  export class GetMandatePortalMandatePortalMandateIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetMandatePortalMandatePortalMandateIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PortalTopupCaptureMandatePortalMandateIdTopupCapturePostRequest = {
    mandateId: string;
    /** PayPal order token */
    token: string;
    tenantId?: TenantId;
  };

  export class PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostRequest = {
    mandateId: string;
    tenantId?: TenantId;
    body: TopupInitiateRequest;
  };

  export class PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
