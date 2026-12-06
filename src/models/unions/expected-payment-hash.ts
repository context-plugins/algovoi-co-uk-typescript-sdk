import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * If supplied, the receipt's payment_hash field must equal this value. Use to bind a receipt to a
 * specific transaction. Format: 'sha256:<hex>'.
 */
export type ExpectedPaymentHash = string;

export const expectedPaymentHashSchema: Schema<ExpectedPaymentHash> = s.of<ExpectedPaymentHash>(
  s.union([s.string()]),
);
