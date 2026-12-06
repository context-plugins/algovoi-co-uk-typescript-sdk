import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentCurrencyAmountPaymentItemSchema,
  type PaymentCurrencyAmountPaymentItem,
} from "./payment-currency-amount-payment-item.js";
import { pendingSchema, type Pending } from "./unions/pending.js";

/**
 * W3C PaymentItem — an item for purchase and its price.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentitem
 */
export type PaymentItem = {
  /** Human-readable description of the item. */
  label: string;
  /** The monetary amount of the item. */
  amount: PaymentCurrencyAmountPaymentItem;
  /** If true, the amount is not final. */
  pending?: Pending;
  /** The refund duration for this item, in days. @default 30 */
  refundPeriod?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentItemSchema: Schema<PaymentItem> = s.object<PaymentItem>(
  {
    label: s.string(),
    amount: paymentCurrencyAmountPaymentItemSchema,
    pending: s.optional(s.lazy(() => pendingSchema)),
    refundPeriod: s.defaulted(s.int(), 30),
    _keysMap: {
      refundPeriod: "refund_period",
    },
  },
  { additionalProperties: s.json() },
);
