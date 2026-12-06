import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { expectedPaymentHashSchema, type ExpectedPaymentHash } from "./unions/expected-payment-hash.js";
import { jwksSchema, type Jwks } from "./unions/jwks.js";

export type PayableReceiptVerifyRequest = {
  jws: string;
  expectedPaymentHash?: ExpectedPaymentHash;
  /** @default false */
  receiptRequired?: boolean;
  jwks?: Jwks;
};

export const payableReceiptVerifyRequestSchema: Schema<PayableReceiptVerifyRequest> =
  s.object<PayableReceiptVerifyRequest>({
    jws: s.string(),
    expectedPaymentHash: s.optional(s.lazy(() => expectedPaymentHashSchema)),
    receiptRequired: s.defaulted(s.boolean(), false),
    jwks: s.optional(s.lazy(() => jwksSchema)),
    _keysMap: {
      expectedPaymentHash: "expected_payment_hash",
      receiptRequired: "receipt_required",
    },
  });
