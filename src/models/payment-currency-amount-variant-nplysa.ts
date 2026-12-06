import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * W3C PaymentCurrencyAmount: monetary value with ISO 4217 currency code.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentcurrencyamount
 */
export type PaymentCurrencyAmountVariantNplysa = {
  /** Three-letter ISO 4217 currency code. */
  currency: string;
  /** The monetary value. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentCurrencyAmountVariantNplysaSchema: Schema<PaymentCurrencyAmountVariantNplysa> =
  s.object<PaymentCurrencyAmountVariantNplysa>(
    {
      currency: s.string(),
      value: s.float64(),
    },
    { additionalProperties: s.json() },
  );
