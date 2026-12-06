import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentCurrencyAmountPaymentShippingOptionSchema,
  type PaymentCurrencyAmountPaymentShippingOption,
} from "./payment-currency-amount-payment-shipping-option.js";
import { selectedSchema, type Selected } from "./unions/selected.js";

/**
 * W3C PaymentShippingOption.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentshippingoption
 */
export type PaymentShippingOption = {
  /** Unique identifier for the shipping option. */
  id: string;
  /** Human-readable description. */
  label: string;
  /** Cost of this shipping option. */
  amount: PaymentCurrencyAmountPaymentShippingOption;
  /** If true, the default option. */
  selected?: Selected;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentShippingOptionSchema: Schema<PaymentShippingOption> = s.object<PaymentShippingOption>(
  {
    id: s.string(),
    label: s.string(),
    amount: paymentCurrencyAmountPaymentShippingOptionSchema,
    selected: s.optional(s.lazy(() => selectedSchema)),
  },
  { additionalProperties: s.json() },
);
