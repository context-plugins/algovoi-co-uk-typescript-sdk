import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { negotiateRequestInternalSchema, type NegotiateRequest } from "../models/negotiate-request.js";
import {
  payableReceiptVerifyRequestSchema,
  type PayableReceiptVerifyRequest,
} from "../models/payable-receipt-verify-request.js";
import {
  payableRfc9421VerifyRequestSchema,
  type PayableRfc9421VerifyRequest,
} from "../models/payable-rfc9421-verify-request.js";
import {
  payableUrlScreenRequestInternalSchema,
  type PayableUrlScreenRequest,
} from "../models/payable-url-screen-request.js";
import { xPaymentModelSchema, type XPaymentModel } from "../models/unions/xpayment-model.js";
import type { Servers } from "../servers.js";

export class Payable {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Negotiate Capabilities
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  negotiateCapabilitiesPayV1NegotiateGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pay/v1/negotiate"),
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
   * Negotiate
   *
   * @returns Successful Response
   *
   * @throws {@link Payable.NegotiatePayV1NegotiatePostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  negotiatePayV1NegotiatePost(
    request: Payable.NegotiatePayV1NegotiatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Payable.NegotiatePayV1NegotiatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/pay/v1/negotiate"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: negotiateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Payable.NegotiatePayV1NegotiatePostError,
      },
      options,
    );
  }

  /**
   * Pay Compliance Receipt
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  payComplianceReceiptPayV1ComplianceReceiptPost(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/pay/v1/compliance/receipt"),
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
   * Pay Screen Url
   *
   * @returns Successful Response
   *
   * @throws {@link Payable.PayScreenUrlPayV1ScreenUrlPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  payScreenUrlPayV1ScreenUrlPost(
    request: Payable.PayScreenUrlPayV1ScreenUrlPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Payable.PayScreenUrlPayV1ScreenUrlPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/pay/v1/screen/url"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "x-payment",
            value: request.xPayment,
            schema: s.optional(s.lazy(() => xPaymentModelSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: payableUrlScreenRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Payable.PayScreenUrlPayV1ScreenUrlPostError,
      },
      options,
    );
  }

  /**
   * Pay Verify Receipt
   *
   * @returns Successful Response
   *
   * @throws {@link Payable.PayVerifyReceiptPayV1VerifyReceiptPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  payVerifyReceiptPayV1VerifyReceiptPost(
    request: Payable.PayVerifyReceiptPayV1VerifyReceiptPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Payable.PayVerifyReceiptPayV1VerifyReceiptPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/pay/v1/verify/receipt"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "x-payment",
            value: request.xPayment,
            schema: s.optional(s.lazy(() => xPaymentModelSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: payableReceiptVerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Payable.PayVerifyReceiptPayV1VerifyReceiptPostError,
      },
      options,
    );
  }

  /**
   * Pay Verify Rfc9421
   *
   * @returns Successful Response
   *
   * @throws {@link Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  payVerifyRfc9421PayV1VerifyRfc9421Post(
    request: Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/pay/v1/verify/rfc9421"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "x-payment",
            value: request.xPayment,
            schema: s.optional(s.lazy(() => xPaymentModelSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: payableRfc9421VerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError,
      },
      options,
    );
  }

  /**
   * Payable Index
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  payableIndexPayV1IndexGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pay/v1/index"),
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
   * Probe Compliance
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  probeCompliancePayV1ComplianceReceiptGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pay/v1/compliance/receipt"),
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
   * Probe Receipt
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  probeReceiptPayV1VerifyReceiptGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pay/v1/verify/receipt"),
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
   * Probe Rfc9421
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  probeRfc9421PayV1VerifyRfc9421Get(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pay/v1/verify/rfc9421"),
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
   * Probe Url Screen
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  probeUrlScreenPayV1ScreenUrlGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pay/v1/screen/url"),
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
}

export namespace Payable {
  export type NegotiatePayV1NegotiatePostRequest = {
    body: NegotiateRequest;
  };

  export class NegotiatePayV1NegotiatePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<NegotiatePayV1NegotiatePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PayScreenUrlPayV1ScreenUrlPostRequest = {
    xPayment?: XPaymentModel;
    body: PayableUrlScreenRequest;
  };

  export class PayScreenUrlPayV1ScreenUrlPostError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<PayScreenUrlPayV1ScreenUrlPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type PayVerifyReceiptPayV1VerifyReceiptPostRequest = {
    xPayment?: XPaymentModel;
    body: PayableReceiptVerifyRequest;
  };

  export class PayVerifyReceiptPayV1VerifyReceiptPostError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<PayVerifyReceiptPayV1VerifyReceiptPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type PayVerifyRfc9421PayV1VerifyRfc9421PostRequest = {
    xPayment?: XPaymentModel;
    body: PayableRfc9421VerifyRequest;
  };

  export class PayVerifyRfc9421PayV1VerifyRfc9421PostError extends ApiError {
    declare readonly payload:
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error402", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<PayVerifyRfc9421PayV1VerifyRfc9421PostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 402, kind: "error402", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
