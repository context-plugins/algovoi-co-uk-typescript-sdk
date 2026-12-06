import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Cost of this shipping option. */
export type PaymentCurrencyAmountPaymentShippingOption = {
  /** Three-letter ISO 4217 currency code. */
  currency: string;
  /** The monetary value. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentCurrencyAmountPaymentShippingOptionSchema: Schema<PaymentCurrencyAmountPaymentShippingOption> =
  s.object<PaymentCurrencyAmountPaymentShippingOption>(
    {
      currency: s.string(),
      value: s.float64(),
    },
    { additionalProperties: s.json() },
  );
