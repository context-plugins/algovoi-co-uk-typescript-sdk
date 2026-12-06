import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { algSchema, type Alg } from "./unions/alg.js";
import { canonVersionSchema, type CanonVersion } from "./unions/canon-version.js";
import { errorCodeSchema, type ErrorCode } from "./unions/error-code.js";
import { errorFieldSchema, type ErrorField } from "./unions/error-field.js";
import { errorMessageSchema, type ErrorMessage } from "./unions/error-message.js";
import { kidSchema, type Kid } from "./unions/kid.js";
import { payerRefSchema, type PayerRef } from "./unions/payer-ref.js";
import { paymentHashSchema, type PaymentHash } from "./unions/payment-hash.js";
import { requestHashSchema, type RequestHash } from "./unions/request-hash.js";
import { responseHashSchema, type ResponseHash } from "./unions/response-hash.js";
import { screenProviderDidSchema, type ScreenProviderDid } from "./unions/screen-provider-did.js";
import { screenResultSchema, type ScreenResult } from "./unions/screen-result.js";
import {
  serviceIdAlgoVoiPayableCorePayableIdentityApiSchema,
  type ServiceIdAlgoVoiPayableCorePayableIdentityApi,
} from "./unions/service-id-algo-voi-payable-core-payable-identity-api.js";
import { settlementStatusSchema, type SettlementStatus } from "./unions/settlement-status.js";

/** Verification result. */
export type ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi = {
  verified: boolean;
  errorCode?: ErrorCode;
  errorMessage?: ErrorMessage;
  errorField?: ErrorField;
  screenResult?: ScreenResult;
  settlementStatus?: SettlementStatus;
  canonVersion?: CanonVersion;
  alg?: Alg;
  kid?: Kid;
  screenProviderDid?: ScreenProviderDid;
  payerRef?: PayerRef;
  paymentHash?: PaymentHash;
  serviceId?: ServiceIdAlgoVoiPayableCorePayableIdentityApi;
  requestHash?: RequestHash;
  responseHash?: ResponseHash;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receiptVerifyResponseAlgoVoiPayableCorePayableIdentityApiSchema: Schema<ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi> =
  s.object<ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi>(
    {
      verified: s.boolean(),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
      errorMessage: s.optional(s.lazy(() => errorMessageSchema)),
      errorField: s.optional(s.lazy(() => errorFieldSchema)),
      screenResult: s.optional(s.lazy(() => screenResultSchema)),
      settlementStatus: s.optional(s.lazy(() => settlementStatusSchema)),
      canonVersion: s.optional(s.lazy(() => canonVersionSchema)),
      alg: s.optional(s.lazy(() => algSchema)),
      kid: s.optional(s.lazy(() => kidSchema)),
      screenProviderDid: s.optional(s.lazy(() => screenProviderDidSchema)),
      payerRef: s.optional(s.lazy(() => payerRefSchema)),
      paymentHash: s.optional(s.lazy(() => paymentHashSchema)),
      serviceId: s.optional(s.lazy(() => serviceIdAlgoVoiPayableCorePayableIdentityApiSchema)),
      requestHash: s.optional(s.lazy(() => requestHashSchema)),
      responseHash: s.optional(s.lazy(() => responseHashSchema)),
      _keysMap: {
        errorCode: "error_code",
        errorMessage: "error_message",
        errorField: "error_field",
        screenResult: "screen_result",
        settlementStatus: "settlement_status",
        canonVersion: "canon_version",
        screenProviderDid: "screen_provider_did",
        payerRef: "payer_ref",
        paymentHash: "payment_hash",
        serviceId: "service_id",
        requestHash: "request_hash",
        responseHash: "response_hash",
      },
    },
    { additionalProperties: s.json() },
  );
