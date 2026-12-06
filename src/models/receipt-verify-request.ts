import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expectedPaymentHashSchema, type ExpectedPaymentHash } from "./unions/expected-payment-hash.js";
import { jwksSchema, type Jwks } from "./unions/jwks.js";

/** Request body for POST /v1/receipt/verify. */
export type ReceiptVerifyRequest = {
  /**
   * Compact JWS string (header.payload.signature) as returned by /compliance/screen
   * (compliance_receipt_jws field) or /verify (settlement_attestation_jws field).
   */
  jws: string;
  /**
   * If supplied, the receipt's payment_hash field must equal this value. Use to bind a receipt to a
   * specific transaction. Format: 'sha256:<hex>'.
   */
  expectedPaymentHash?: ExpectedPaymentHash;
  /**
   * If True, treat a missing JWS as a MISSING_ENVELOPE error rather than a format error.
   *
   * @default false
   */
  receiptRequired?: boolean;
  /**
   * Optional external JWKS dict ({'keys': [...]}) for verifying receipts signed by a third-party
   * provider. If omitted, AlgoVoi's own platform key is used.
   */
  jwks?: Jwks;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receiptVerifyRequestSchema: Schema<ReceiptVerifyRequest> = s.object<ReceiptVerifyRequest>(
  {
    jws: s.string(),
    expectedPaymentHash: s.optional(s.lazy(() => expectedPaymentHashSchema)),
    receiptRequired: s.defaulted(s.boolean(), false),
    jwks: s.optional(s.lazy(() => jwksSchema)),
    _keysMap: {
      expectedPaymentHash: "expected_payment_hash",
      receiptRequired: "receipt_required",
    },
  },
  { additionalProperties: s.json() },
);
