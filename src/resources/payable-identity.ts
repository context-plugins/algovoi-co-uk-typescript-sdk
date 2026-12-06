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
  receiptVerifyResponseAlgoVoiPayableCorePayableIdentityApiSchema,
  type ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi,
} from "../models/receipt-verify-response-algo-voi-payable-core-payable-identity-api.js";
import type { Servers } from "../servers.js";

export class PayableIdentity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Verify Receipt Post
   *
   * @returns Successful Response
   *
   * @throws {@link PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyReceiptPostV1ReceiptVerifyPost(
    request: PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi,
    PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError
  > {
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
        success: { kind: "json", schema: receiptVerifyResponseAlgoVoiPayableCorePayableIdentityApiSchema },
        errorFactory: PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError,
      },
      options,
    );
  }
}

export namespace PayableIdentity {
  export type VerifyReceiptPostV1ReceiptVerifyPostRequest = {
    body: ReceiptVerifyRequest;
  };

  export class VerifyReceiptPostV1ReceiptVerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyReceiptPostV1ReceiptVerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
